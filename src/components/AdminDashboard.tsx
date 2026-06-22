import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { 
  Lock, 
  Unlock, 
  Calendar, 
  Trash2, 
  RefreshCw, 
  Search, 
  Filter, 
  ExternalLink,
  Users,
  Briefcase,
  PhoneCall,
  Mail,
  AlertTriangle,
  X,
  Check,
  Plus,
  Download,
  Eye,
  Clock,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronRight
} from "lucide-react";

interface Lead {
  id: string;
  type: "project" | "schedule" | "contact";
  timestamp: string;
  data: {
    firstName?: string;
    lastName?: string;
    name?: string;
    email: string;
    phone?: string;
    country?: string;
    category?: string;
    budget?: string;
    preferTime?: string;
    contactPriority?: string;
    requirements?: string;
    date?: string;
    time?: string;
    notes?: string;
    subject?: string;
    message?: string;
  };
  status?: "New" | "Contacted" | "In Progress" | "Converted" | "Closed";
}

interface AdminDashboardProps {
  onBackToSite: () => void;
}

export default function AdminDashboard({ onBackToSite }: AdminDashboardProps) {
  const [passcode, setPasscode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [detailedBlockedDates, setDetailedBlockedDates] = useState<any[]>([]);
  const [isMongoConnected, setIsMongoConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  // New Blocked Date Input State
  const [newBlockedDate, setNewBlockedDate] = useState("");
  const [blockingLoading, setBlockingLoading] = useState(false);

  // Admin Visual Calendar Navigation State (Allows Saqib to click dates directly to toggle block status)
  const [adminCalYear, setAdminCalYear] = useState(new Date().getFullYear());
  const [adminCalMonth, setAdminCalMonth] = useState(new Date().getMonth());

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "project" | "schedule" | "contact">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Selected Date to manage specific time slot locks
  const [selectedAdminDate, setSelectedAdminDate] = useState<string>("");
  
  // Toast Notification Message
  const [toastMessage, setToastMessage] = useState<string>("");

  // Detailed Modal view for selected inquiry record
  const [leadDetailsModal, setLeadDetailsModal] = useState<Lead | null>(null);

  // SMTP Config state checkers
  const [smtpStatus, setSmtpStatus] = useState<any>(null);
  const [smtpLoading, setSmtpLoading] = useState(false);
  const [testEmailAddress, setTestEmailAddress] = useState("startupsbysaqib@gmail.com");
  const [smtpTestResult, setSmtpTestResult] = useState<any>(null);

  const fetchSmtpStatus = async (codeToVerify: string) => {
    try {
      const res = await fetch("/api/admin/smtp-status", {
        headers: {
          "x-admin-key": codeToVerify,
        }
      });
      if (res.ok) {
        const data = await res.json();
        setSmtpStatus(data);
      }
    } catch (err) {
      console.error("Failed to fetch SMTP status:", err);
    }
  };

  const handleTestSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const savedPasscode = localStorage.getItem("saqib_admin_passcode") || passcode;
    if (!savedPasscode) return;

    setSmtpLoading(true);
    setSmtpTestResult(null);
    try {
      const res = await fetch("/api/admin/smtp-test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": savedPasscode,
        },
        body: JSON.stringify({ email: testEmailAddress }),
      });
      const data = await res.json();
      setSmtpTestResult({
        success: res.ok && data.success,
        message: data.message || data.error || "Unknown response from test API."
      });
      if (res.ok && data.success) {
        showToast("💡 SMTP Test Email Sent successfully!");
      } else {
        showToast("⚠️ SMTP Test Email send failed.");
      }
    } catch (err: any) {
      setSmtpTestResult({
        success: false,
        message: err.message
      });
      showToast("🔴 Connection error while running live email SMTP test.");
    } finally {
      setSmtpLoading(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => current === msg ? "" : current);
    }, 4500);
  };

  // Load saved session on mount
  useEffect(() => {
    const savedPasscode = localStorage.getItem("saqib_admin_passcode") || "";
    if (savedPasscode) {
      // Validate saved passcode
      verifyAndLoad(savedPasscode);
    }
  }, [refreshTrigger]);

  const verifyAndLoad = async (codeToVerify: string) => {
    setLoading(true);
    setAuthError("");
    try {
      // Fetch leads with passcode header to authenticate
      const leadsRes = await fetch("/api/leads", {
        headers: {
          "x-admin-key": codeToVerify,
        }
      });

      if (leadsRes.ok) {
        const leadsData = await leadsRes.json();
        setLeads(leadsData.leads || []);
        setIsMongoConnected(!!leadsData.isMongoConnected);
        setIsAuthenticated(true);
        localStorage.setItem("saqib_admin_passcode", codeToVerify);
        
        // Fetch unavailable dates
        const datesRes = await fetch("/api/unavailable-dates");
        if (datesRes.ok) {
          const datesData = await datesRes.json();
          setBlockedDates(Array.isArray(datesData.dates) ? datesData.dates : (Array.isArray(datesData) ? datesData : []));
          setDetailedBlockedDates(Array.isArray(datesData.detailedDates) ? datesData.detailedDates : []);
        }

        // Fetch SMTP configuration diagnostics
        fetchSmtpStatus(codeToVerify);
      } else {
        const errData = await leadsRes.json().catch(() => ({}));
        setAuthError(errData.error || "Authentication failed. Invalid passcode.");
        setIsAuthenticated(false);
        localStorage.removeItem("saqib_admin_passcode");
      }
    } catch (err: any) {
      setAuthError("Network failure connecting to MongoDB: " + err.message);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setAuthError("Please input an admin passcode.");
      return;
    }
    verifyAndLoad(passcode.trim());
  };

  const handleLogout = async () => {
    try {
      await fetch("/admin/logout", { method: "POST" });
    } catch (e) {}
    localStorage.removeItem("saqib_admin_passcode");
    setPasscode("");
    setIsAuthenticated(false);
    setLeads([]);
  };

  // Helper to re-fetch dates cleanly
  const fetchUnavailableDates = async () => {
    try {
      const datesRes = await fetch("/api/unavailable-dates");
      if (datesRes.ok) {
        const datesData = await datesRes.json();
        setBlockedDates(Array.isArray(datesData.dates) ? datesData.dates : (Array.isArray(datesData) ? datesData : []));
        setDetailedBlockedDates(Array.isArray(datesData.detailedDates) ? datesData.detailedDates : []);
      }
    } catch (err) {
      console.error("Error loading dates:", err);
    }
  };

  // Block a dynamic date
  const handleBlockDate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlockedDate) return;
    setBlockingLoading(true);
    try {
      const activeCode = localStorage.getItem("saqib_admin_passcode") || "";
      const res = await fetch("/api/unavailable-dates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": activeCode
        },
        body: JSON.stringify({ date: newBlockedDate, blockedEntirely: true, slots: [] })
      });

      if (res.ok) {
        setNewBlockedDate("");
        showToast(`Successfully blocked chosen date: ${newBlockedDate}`);
        await fetchUnavailableDates();
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to block chosen date.");
      }
    } catch (err: any) {
      showToast("Error blocking date: " + err.message);
    } finally {
      setBlockingLoading(false);
    }
  };

  // Unblock/Delete a date
  const handleUnblockDate = async (dateStr: string) => {
    try {
      const activeCode = localStorage.getItem("saqib_admin_passcode") || "";
      const res = await fetch("/api/unavailable-dates", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": activeCode
        },
        body: JSON.stringify({ date: dateStr })
      });

      if (res.ok) {
        showToast(`Successfully unblocked date: ${dateStr}`);
        setBlockedDates(prev => prev.filter(d => d !== dateStr));
        setDetailedBlockedDates(prev => prev.filter(d => d.date !== dateStr));
      } else {
        showToast("Failed to unblock date.");
      }
    } catch (err: any) {
      showToast("Error unblocking date: " + err.message);
    }
  };

  // Block/unblock an entire date
  const handleToggleBlockDate = async (dateStr: string) => {
    const isCurrentlyBlocked = blockedDates.includes(dateStr);
    const activeCode = localStorage.getItem("saqib_admin_passcode") || "";

    // Optimistic UI updates
    if (isCurrentlyBlocked) {
      setBlockedDates(prev => prev.filter(d => d !== dateStr));
      setDetailedBlockedDates(prev => prev.filter(item => item.date !== dateStr));
    } else {
      setBlockedDates(prev => [...prev, dateStr]);
      setDetailedBlockedDates(prev => {
        const filtered = prev.filter(item => item.date !== dateStr);
        return [...filtered, { date: dateStr, blockedEntirely: true, slots: [] }];
      });
    }

    try {
      const res = await fetch("/api/unavailable-dates", {
        method: isCurrentlyBlocked ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": activeCode
        },
        body: JSON.stringify({ date: dateStr, blockedEntirely: true })
      });

      if (res.ok) {
        showToast(isCurrentlyBlocked ? `Successfully unblocked ${dateStr} entirely.` : `Blocked ${dateStr} entirely.`);
        await fetchUnavailableDates();
      } else {
        await fetchUnavailableDates();
        const data = await res.json().catch(() => ({}));
        showToast(data.error || "Failed to toggle date block.");
      }
    } catch (err: any) {
      await fetchUnavailableDates();
      showToast("Communication error: " + err.message);
    }
  };

  // Toggle dynamic time slot blocking
  const handleToggleSlotBlock = async (dateStr: string, slotStr: string) => {
    const activeCode = localStorage.getItem("saqib_admin_passcode") || "";
    
    // Find if the date already exists in the detailedBlockedDates array
    const existing = detailedBlockedDates.find((item) => item.date === dateStr);
    const isCurrentlySlotBlocked = existing ? existing.slots.includes(slotStr) : false;

    // Optimistically update slots in state
    setDetailedBlockedDates(prev => {
      let found = false;
      const nextList = prev.map(item => {
        if (item.date === dateStr) {
          found = true;
          const slots = item.slots.includes(slotStr) 
            ? item.slots.filter((s: string) => s !== slotStr)
            : [...item.slots, slotStr];
          
          return { ...item, blockedEntirely: false, slots };
        }
        return item;
      });

      if (!found) {
        nextList.push({ date: dateStr, blockedEntirely: false, slots: [slotStr] });
      }
      return nextList;
    });

    try {
      const res = await fetch("/api/unavailable-dates/toggle-slot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": activeCode
        },
        body: JSON.stringify({ date: dateStr, slot: slotStr })
      });

      if (res.ok) {
        showToast(isCurrentlySlotBlocked ? `Unblocked slot "${slotStr}" on ${dateStr}.` : `Blocked slot "${slotStr}" on ${dateStr}.`);
        await fetchUnavailableDates();
      } else {
        await fetchUnavailableDates();
        const data = await res.json().catch(() => ({}));
        showToast(data.error || "Failed to toggle slot block.");
      }
    } catch (err: any) {
      await fetchUnavailableDates();
      showToast("Communication error: " + err.message);
    }
  };

  // Update lead tracking status in DB
  const handleLeadStatusUpdate = async (leadId: string, nextStatus: string) => {
    const activeCode = localStorage.getItem("saqib_admin_passcode") || "";
    try {
      const res = await fetch(`/api/leads/${leadId}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": activeCode
        },
        body: JSON.stringify({ status: nextStatus })
      });

      if (res.ok) {
        setLeads((prev) => 
          prev.map((lead) => (lead.id === leadId ? { ...lead, status: nextStatus as any } : lead))
        );
        showToast(`Lead ${leadId} status updated to "${nextStatus}".`);
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to update lead status.");
      }
    } catch (err: any) {
      showToast("Network error: " + err.message);
    }
  };

  // Clear All Leads database purge
  const handleClearAllLeads = async () => {
    if (!confirm("⚠️ WARNING: This will permanently wipe all generated leads from your database records. Proceed?")) {
      return;
    }
    try {
      const activeCode = localStorage.getItem("saqib_admin_passcode") || "";
      const res = await fetch("/api/leads/clear", {
        method: "POST",
        headers: {
          "x-admin-key": activeCode
        }
      });
      if (res.ok) {
        setLeads([]);
        alert("Success: Leads successfully wiped from MongoDB/RAM storage!");
      } else {
        alert("Action failed to authorize.");
      }
    } catch (err: any) {
      alert("Purge failed: " + err.message);
    }
  };

  // Count helper statistics according to Admin specification
  const totalLeads = leads.length;
  const totalBookings = leads.filter(l => l.type === "schedule").length;
  const contactedLeads = leads.filter(l => l.status === "Contacted").length;
  const convertedLeads = leads.filter(l => l.status === "Converted").length;
  const pendingLeads = leads.filter(l => l.status === "New" || !l.status).length;

  const projectLeadsCount = leads.filter(l => l.type === "project").length;
  const scheduleLeadsCount = leads.filter(l => l.type === "schedule").length;
  const contactLeadsCount = leads.filter(l => l.type === "contact").length;

  // Filter & Search Leads logic
  const filteredLeads = leads.filter(lead => {
    // 1. Filter by type
    if (filterType !== "all" && lead.type !== filterType) {
      return false;
    }
    // 2. Filter by status
    if (statusFilter !== "all") {
      const activeStatus = lead.status || "New";
      if (activeStatus !== statusFilter) {
        return false;
      }
    }
    // 3. Filter by search query (Fully inclusive client details lookup)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const n = (lead.data.name || "").toLowerCase();
      const fn = (lead.data.firstName || "").toLowerCase();
      const ln = (lead.data.lastName || "").toLowerCase();
      const em = (lead.data.email || "").toLowerCase();
      const sub = (lead.data.subject || "").toLowerCase();
      const msg = (lead.data.message || "").toLowerCase();
      const req = (lead.data.requirements || "").toLowerCase();
      const cat = (lead.data.category || "").toLowerCase();
      const ph = (lead.data.phone || "").toLowerCase();
      const co = (lead.data.country || "").toLowerCase();
      const bud = (lead.data.budget || "").toLowerCase();
      const pref = (lead.data.preferTime || "").toLowerCase();
      const pr = (lead.data.contactPriority || "").toLowerCase();
      const not = (lead.data.notes || "").toLowerCase();
      const dt = (lead.data.date || "").toLowerCase();
      const tm = (lead.data.time || "").toLowerCase();
      const st = (lead.status || "new").toLowerCase();
      const lid = (lead.id || "").toLowerCase();
      
      return (
        n.includes(query) || 
        fn.includes(query) || 
        ln.includes(query) || 
        em.includes(query) || 
        sub.includes(query) || 
        msg.includes(query) || 
        req.includes(query) || 
        cat.includes(query) ||
        ph.includes(query) ||
        co.includes(query) ||
        bud.includes(query) ||
        pref.includes(query) ||
        pr.includes(query) ||
        not.includes(query) ||
        dt.includes(query) ||
        tm.includes(query) ||
        st.includes(query) ||
        lid.includes(query)
      );
    }
    return true;
  });

  return (
    <div id="admin-workspace" className="min-h-screen bg-black text-neutral-100 flex flex-col font-sans selection:bg-neutral-800">
      
      {/* HEADER RAIL */}
      <header className="border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-amber-500 animate-pulse border border-amber-600" />
            <h1 className="font-mono text-xs uppercase tracking-widest text-[#D9D9D9] font-medium">
              Startups By Saqib <span className="text-neutral-500">| PRIVATE CONSOLE</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="text-neutral-400 hover:text-white transition-colors text-xs font-mono border border-neutral-800 hover:border-neutral-700 px-4 py-2 flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
              View Public Website
            </button>
            
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors text-xs font-mono px-4 py-2 border border-neutral-800"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      </header>

      {/* LOGIN VIEW */}
      {!isAuthenticated ? (
        <main className="flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-black via-neutral-950 to-black">
          <div className="relative w-full max-w-md bg-neutral-950 border border-neutral-900 p-8 shadow-2xl space-y-6">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neutral-900 via-amber-500/50 to-neutral-900" />
            
            <div className="space-y-2 text-center">
              <div className="mx-auto h-12 w-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-500 mb-2 shadow-inner">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-light tracking-wider text-white">Administrator Verification</h2>
              <p className="text-xs text-neutral-500 font-light">
                Secure access gateway restricted to CEO Saqib. Enter the passcode to authenticate session.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1.5">
                  Private Passcode
                </label>
                <input
                  type="password"
                  placeholder="Enter Passcode..."
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full bg-black border border-neutral-800 focus:border-neutral-500 rounded-none text-sm px-4 py-3 text-white outline-none font-mono text-center tracking-widest placeholder:text-neutral-700 placeholder:tracking-normal transition-all"
                  disabled={loading}
                  autoFocus
                />
              </div>

              {authError && (
                <div className="p-3 bg-red-950/25 border border-red-900/40 text-red-400 text-xs font-light rounded flex gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 stroke-[1.5]" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white hover:bg-[#D1D1D1] text-black font-bold text-xs uppercase tracking-widest py-3 font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-neutral-600" />
                    Validating...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 text-black stroke-[1.8]" />
                    Decrypt Console
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-2">
              <span className="text-[10px] font-mono text-neutral-600 bg-neutral-900/40 px-3 py-1.5 border border-dashed border-neutral-900">
                Authorized Workspace Credentials Required
              </span>
            </div>
          </div>
        </main>
      ) : (
        /* REGISTERED COMMAND CONSOLE VIEW */
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* DASHBOARD STATISTICS CARDS HIGHLIGHTS */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            
            <div className="bg-neutral-950 border border-neutral-900 p-4 shadow-sm hover:border-neutral-800 transition-all flex flex-col justify-between rounded relative overflow-hidden">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">Total Leads</span>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-light text-white tracking-tight">{totalLeads}</span>
                <span className="text-[9px] bg-neutral-900 border border-neutral-800 text-neutral-400 px-2 py-0.5 rounded font-mono uppercase">All</span>
              </div>
            </div>

            <div className="bg-neutral-950 border border-blue-900/40 p-4 shadow-sm hover:border-blue-900/60 transition-all flex flex-col justify-between rounded relative overflow-hidden">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 block">Total Bookings</span>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-light text-blue-400 tracking-tight">{totalBookings}</span>
                <span className="text-[9px] bg-blue-950/30 border border-blue-900/30 text-blue-400 px-2 py-0.5 rounded font-mono uppercase">Calls</span>
              </div>
            </div>

            <div className="bg-neutral-950 border border-yellow-905/30 p-4 shadow-sm hover:border-yellow-905/50 transition-all flex flex-col justify-between rounded relative overflow-hidden">
              <span className="text-[10px] font-mono uppercase tracking-wider text-yellow-500 block">Contacted Leads</span>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-light text-yellow-500 tracking-tight">{contactedLeads}</span>
                <span className="text-[9px] bg-yellow-950/30 border border-yellow-900/20 text-yellow-500 px-2 py-0.5 rounded font-mono uppercase">Contacted</span>
              </div>
            </div>

            <div className="bg-neutral-950 border border-emerald-905/30 p-4 shadow-sm hover:border-emerald-905/50 transition-all flex flex-col justify-between rounded relative overflow-hidden">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block">Converted Leads</span>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-light text-emerald-400 tracking-tight">{convertedLeads}</span>
                <span className="text-[9px] bg-emerald-950/30 border border-emerald-900/20 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase">Converted</span>
              </div>
            </div>

            <div className="bg-neutral-950 border border-purple-905/30 p-4 shadow-sm hover:border-purple-905/50 transition-all flex flex-col justify-between rounded relative overflow-hidden">
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-450 block">Pending Leads</span>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-light text-purple-400 tracking-tight">{pendingLeads}</span>
                <span className="text-[9px] bg-purple-950/30 border border-purple-900/20 text-purple-400 px-2 py-0.5 rounded font-mono uppercase">New</span>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* SIDEBAR BLOCK DATES PANEL (4 COLS) */}
            <div className="lg:col-span-4 bg-neutral-950 border border-neutral-900 p-6 space-y-6 shadow-md rounded-lg">
              <div className="space-y-1 border-b border-neutral-900 pb-4">
                <h3 className="text-sm font-medium tracking-wide text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500 stroke-[1.8]" />
                  Consultation scheduler state
                </h3>
                <p className="text-[11px] text-neutral-500 leading-normal font-light">
                  Toggle dynamic blackout parameters. Click any day on the visual grid below to manage specific hours or lock full-day meetings blockages.
                </p>
              </div>

              {/* Block Date input */}
              <form onSubmit={handleBlockDate} className="space-y-3">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                    Quick full-day blackout builder
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={newBlockedDate}
                      onChange={(e) => setNewBlockedDate(e.target.value)}
                      required
                      className="flex-1 bg-black border border-neutral-800 text-xs text-white p-2.5 outline-none focus:border-amber-500 font-mono transition-all"
                    />
                    <button
                      type="submit"
                      disabled={blockingLoading}
                      className="bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Block
                    </button>
                  </div>
                </div>
              </form>

              {/* --- INTERACTIVE MULTI-BLOCK CALENDAR (VIRTUAL SELECTOR) --- */}
              <div className="border border-neutral-900 bg-neutral-950/40 p-4 space-y-3.5 rounded shadow-inner">
                <div className="flex items-center justify-between pb-2.5 border-b border-neutral-900">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#D9D9D9] font-medium">BLOCK TARGET CALENDAR</span>
                  <div className="flex items-center gap-1.5">
                    <button 
                      type="button" 
                      onClick={() => {
                        if (adminCalMonth === 0) {
                          setAdminCalMonth(11);
                          setAdminCalYear(prev => prev - 1);
                        } else {
                          setAdminCalMonth(prev => prev - 1);
                        }
                      }}
                      className="text-xs text-neutral-400 hover:text-white px-2 py-0.5 bg-neutral-950 border border-neutral-800 rounded hover:border-neutral-700 select-none cursor-pointer"
                    >
                      ◀
                    </button>
                    <span className="text-[11px] font-mono font-bold text-white tracking-tight">
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][adminCalMonth]} {adminCalYear}
                    </span>
                    <button 
                      type="button" 
                      onClick={() => {
                        if (adminCalMonth === 11) {
                          setAdminCalMonth(0);
                          setAdminCalYear(prev => prev + 1);
                        } else {
                          setAdminCalMonth(prev => prev + 1);
                        }
                      }}
                      className="text-xs text-neutral-400 hover:text-white px-2 py-0.5 bg-neutral-950 border border-neutral-800 rounded hover:border-neutral-700 select-none cursor-pointer"
                    >
                      ▶
                    </button>
                  </div>
                </div>

                {/* Day of week labels */}
                <div className="grid grid-cols-7 text-center text-neutral-600 font-mono text-[9px] font-black uppercase tracking-wider">
                  {["S", "M", "T", "W", "T", "F", "S"].map((lbl, idx) => (
                    <div key={idx}>{lbl}</div>
                  ))}
                </div>

                {/* Grid cells */}
                <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-center">
                  {(() => {
                    const daysInMonth = new Date(adminCalYear, adminCalMonth + 1, 0).getDate();
                    const startDayIdx = new Date(adminCalYear, adminCalMonth, 1).getDay();
                    const calendarCells = [];

                    // Leading empty spaces
                    for (let i = 0; i < startDayIdx; i++) {
                      calendarCells.push(<div key={`empty-${i}`} className="h-6" />);
                    }

                    // Days of month
                    for (let d = 1; d <= daysInMonth; d++) {
                      const dayStr = `${adminCalYear}-${String(adminCalMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
                      
                      const isFullBlocked = blockedDates.includes(dayStr);
                      const detailMatch = detailedBlockedDates.find((item) => item.date === dayStr);
                      const isPartiallyBlocked = detailMatch && !detailMatch.blockedEntirely && detailMatch.slots && detailMatch.slots.length > 0;
                      const isSelected = selectedAdminDate === dayStr;

                      const isDayToday = new Date().setHours(0,0,0,0) === new Date(adminCalYear, adminCalMonth, d).setHours(0,0,0,0);

                      let dateStyle = "text-neutral-400 hover:bg-neutral-900 hover:text-white";
                      if (isFullBlocked) {
                        dateStyle = "bg-red-950/40 text-red-400 border border-red-900/50 hover:bg-red-900/30";
                      } else if (isPartiallyBlocked) {
                        dateStyle = "bg-amber-950/40 text-amber-400 border border-amber-900/50 hover:bg-amber-900/30";
                      } else if (isDayToday) {
                        dateStyle = "bg-neutral-900 text-white border border-neutral-700 hover:bg-neutral-800";
                      }

                      if (isSelected) {
                        dateStyle += " ring-2 ring-white ring-offset-2 ring-offset-black";
                      }

                      calendarCells.push(
                        <button
                          key={`day-${d}`}
                          type="button"
                          onClick={() => setSelectedAdminDate(dayStr)}
                          title={`${isFullBlocked ? "Fully Blocked" : isPartiallyBlocked ? "Partially Blocked" : "Open Status"} - ${dayStr}`}
                          className={`h-7 w-7 rounded-full text-[10px] font-mono flex items-center justify-center mx-auto transition-all relative cursor-pointer ${dateStyle}`}
                        >
                          <span>{d}</span>
                          {isFullBlocked && (
                            <span className="absolute bottom-0 w-1 h-1 bg-red-400 rounded-full" />
                          )}
                          {isPartiallyBlocked && (
                            <span className="absolute bottom-0 w-1 h-1 bg-amber-400 rounded-full animate-pulse" />
                          )}
                        </button>
                      );
                    }
                    return calendarCells;
                  })()}
                </div>

                {/* LEGEND CLASSIFIERS */}
                <div className="pt-2 border-t border-neutral-900 flex justify-between items-center text-[10px] text-neutral-500 font-mono">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>Locked Day</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>Locked Slots</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
                    <span>Open Day</span>
                  </div>
                </div>
              </div>

              {/* DYNAMIC SELECTED DATE SLOT CONTROLS */}
              {selectedAdminDate ? (() => {
                const match = detailedBlockedDates.find((item) => item.date === selectedAdminDate);
                const isFullUnavail = blockedDates.includes(selectedAdminDate) || (match && match.blockedEntirely);
                const blockedSlotsOnThisDate = match && match.slots ? match.slots : [];

                return (
                  <div className="bg-neutral-950 border border-neutral-900 p-4 rounded-lg space-y-4 shadow-md bg-gradient-to-b from-neutral-950 to-neutral-950/40">
                    <div className="flex justify-between items-center pb-2.5 border-b border-neutral-900">
                      <div>
                        <span className="text-[9px] font-mono text-neutral-500 block uppercase tracking-wider">Configure dynamic blocks</span>
                        <span className="text-xs font-mono font-semibold text-white uppercase">{selectedAdminDate}</span>
                      </div>
                      <button
                        onClick={() => setSelectedAdminDate("")}
                        className="text-neutral-500 hover:text-white p-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between bg-black p-2.5 border border-neutral-900 rounded">
                      <div className="flex flex-col">
                        <span className="text-[11px] font-medium text-white">Block Entire Day</span>
                        <span className="text-[9px] text-neutral-500">Hold consultations offline</span>
                      </div>
                      <button
                        onClick={() => handleToggleBlockDate(selectedAdminDate)}
                        className={`px-3 py-1 text-[9px] font-mono uppercase tracking-wider transition-colors font-bold ${
                          isFullUnavail
                            ? "bg-red-500 text-black hover:bg-red-400"
                            : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:bg-neutral-800"
                        }`}
                      >
                        {isFullUnavail ? "Blocked" : "Block Day"}
                      </button>
                    </div>

                    {!isFullUnavail ? (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-neutral-400 block tracking-wide uppercase">Toggle hours blocking:</span>
                        
                        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                          {[
                            "1:00 PM – 2:00 PM",
                            "2:00 PM – 3:00 PM",
                            "9:00 PM – 10:00 PM",
                            "10:00 PM – 11:00 PM",
                            "11:00 PM – 12:00 AM",
                            "12:00 AM – 1:00 AM",
                            "1:00 AM – 2:00 AM"
                          ].map((slot) => {
                            const isSlotBlocked = blockedSlotsOnThisDate.includes(slot);
                            return (
                              <div key={slot} className="flex items-center justify-between bg-black px-2.5 py-2 border border-neutral-900 rounded hover:border-neutral-850 text-xs">
                                <span className="font-mono text-neutral-300 text-[11px]">{slot}</span>
                                <button
                                  onClick={() => handleToggleSlotBlock(selectedAdminDate, slot)}
                                  className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider transition-colors border font-bold ${
                                    isSlotBlocked
                                      ? "bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25"
                                      : "bg-neutral-900 text-neutral-550 border-neutral-800 hover:bg-neutral-800"
                                  }`}
                                >
                                  {isSlotBlocked ? "Blocked" : "Free"}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-red-950/20 border border-red-900/20 text-[10px] text-red-400 font-mono flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Entire day blocked. Sub-slots are deactivated.</span>
                      </div>
                    )}
                  </div>
                );
              })() : (
                <div className="p-4 bg-neutral-950 border border-neutral-900 rounded border-dashed text-center text-[10px] text-neutral-500 font-mono leading-relaxed">
                  <Info className="w-4 h-4 mx-auto mb-1 text-neutral-600 block" />
                  Select any calendar date cell to configure precise sub-day booking locks.
                </div>
              )}

              {/* Blackout statistics tracker */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                    Active Blackout register ({blockedDates.length})
                  </span>
                </div>
                
                {blockedDates.length === 0 ? (
                  <div className="p-4 bg-neutral-900/35 border border-dashed border-neutral-900 text-center text-[11px] text-neutral-500">
                    No active booking blocks currently registered.
                  </div>
                ) : (
                  <div className="max-h-36 overflow-y-auto space-y-1 pr-1 border border-neutral-900 p-2 bg-neutral-900/20 rounded">
                    {blockedDates.map((dateStr) => (
                      <div key={dateStr} className="flex justify-between items-center text-[11px] bg-black px-2.5 py-1 border border-neutral-900">
                        <span className="font-mono text-neutral-300">{dateStr}</span>
                        <button
                          type="button"
                          onClick={() => handleUnblockDate(dateStr)}
                          className="text-neutral-500 hover:text-red-400 p-1 hover:bg-neutral-900 transition-all cursor-pointer"
                          title="Remove Block"
                        >
                          <Trash2 className="w-3 h-3 stroke-[1.5]" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* --- SMTP CONTEXTUAL DIAGNOSTIC CARDS --- */}
              <div className="border border-neutral-900 bg-neutral-950/40 p-5 rounded space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-neutral-900">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#D9D9D9] font-medium flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-purple-400" />
                    SMTP Forwarding diagnostics
                  </h4>
                  <button
                    type="button"
                    onClick={() => fetchSmtpStatus(localStorage.getItem("saqib_admin_passcode") || "")}
                    className="p-1 hover:bg-neutral-900 text-neutral-500 hover:text-white transition-all rounded cursor-pointer"
                    title="Reload SMTP Status"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>

                {/* Live Status Indicator */}
                {!smtpStatus ? (
                  <div className="text-[11px] font-mono text-neutral-500 animate-pulse flex items-center gap-2 py-1">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Analyzing active mail configurations...
                  </div>
                ) : smtpStatus.success ? (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded text-xs text-emerald-400 font-mono space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      SYSTEM STATUS: OPERATIONAL
                    </div>
                    <p className="text-[10px] text-neutral-400 font-sans leading-normal">
                      The mail server is responding, authenticated, and ready to forward real-time leads.
                    </p>
                  </div>
                ) : (
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded text-xs text-red-400 font-mono space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      SYSTEM STATUS: OFFLINE
                    </div>
                    <p className="text-[10px] text-neutral-400 font-sans leading-normal text-start">
                      Email forwarding is inactive. Inquiries will log to database in admin dashboard, but automatic email delivery to Saqib is currently bypassed.
                    </p>
                  </div>
                )}

                {/* Config audit details */}
                {smtpStatus && (
                  <div className="space-y-1.5 text-[11px] font-mono bg-black rounded p-3 border border-neutral-900">
                    <div className="flex justify-between items-center text-start">
                      <span className="text-neutral-500">SMTP_HOST:</span>
                      <span className="text-neutral-300 font-bold truncate max-w-[140px]" title={smtpStatus.configState?.SMTP_HOST}>
                        {smtpStatus.configState?.SMTP_HOST || "Unset"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-start">
                      <span className="text-neutral-500">SMTP_PORT:</span>
                      <span className="text-neutral-300 font-bold">{smtpStatus.configState?.SMTP_PORT || "Unset"}</span>
                    </div>
                    <div className="flex justify-between items-center text-start">
                      <span className="text-neutral-500">SMTP_USER:</span>
                      <span className="text-neutral-300 font-bold truncate max-w-[140px]" title={smtpStatus.configState?.SMTP_USER}>
                        {smtpStatus.configState?.SMTP_USER || "Unset"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-start">
                      <span className="text-neutral-500">SMTP_PASS:</span>
                      <span className={`font-bold ${smtpStatus.configState?.SMTP_PASS_LENGTH ? "text-emerald-500" : "text-amber-500"}`}>
                        {smtpStatus.configState?.SMTP_PASS_LENGTH ? `Set (${smtpStatus.configState.SMTP_PASS_LENGTH} chars)` : "Unset"}
                      </span>
                    </div>
                  </div>
                )}

                {/* Specific configuration error warnings */}
                {smtpStatus && !smtpStatus.success && smtpStatus.error && (
                  <div className="bg-neutral-900 p-3 rounded border border-neutral-850 space-y-1 text-start">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-red-400 font-bold block">CONNECTION LOG REPORT</span>
                    <pre className="text-[10px] font-mono text-neutral-300 whitespace-pre-wrap break-all leading-normal max-h-36 overflow-y-auto">
                      {smtpStatus.error}
                    </pre>
                  </div>
                )}

                {/* Diagnostic test dispatch utility built for Saqib */}
                {smtpStatus && (
                  <form onSubmit={handleTestSmtp} className="space-y-2 text-start">
                    <label className="block text-[9px] font-mono uppercase tracking-widest text-neutral-400">
                      Forwarding Dispatcher Test
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="email"
                        required
                        value={testEmailAddress}
                        onChange={(e) => setTestEmailAddress(e.target.value)}
                        placeholder="Recipient email address"
                        className="flex-1 bg-black border border-neutral-800 text-[11px] text-white p-2 outline-none focus:border-purple-500 font-mono rounded"
                      />
                      <button
                        type="submit"
                        disabled={smtpLoading}
                        className="bg-purple-950 hover:bg-purple-900 hover:text-white border border-purple-800 text-purple-300 px-3 py-2 text-[10px] font-bold font-mono uppercase tracking-wide rounded transition-all cursor-pointer flex items-center justify-center gap-1 shrink-0"
                      >
                        {smtpLoading ? (
                          <RefreshCw className="w-3 h-3 animate-spin" />
                        ) : (
                          "Test Link"
                        )}
                      </button>
                    </div>

                    {/* Show execution feedback */}
                    {smtpTestResult && (
                      <div className={`p-2.5 rounded text-[10px] font-mono leading-relaxed border text-start ${
                        smtpTestResult.success 
                          ? "bg-emerald-950/15 border-emerald-950 text-emerald-400" 
                          : "bg-red-950/15 border-red-950 text-red-400"
                      }`}>
                        <div className="font-bold uppercase tracking-wider mb-0.5">
                          {smtpTestResult.success ? "✓ Mail Sent" : "✗ SMTP Blocked"}
                        </div>
                        <p className="text-[10px] leading-normal">{smtpTestResult.message}</p>
                      </div>
                    )}
                  </form>
                )}

                {/* Helpful guides on configuring app passwords */}
                <div className="bg-neutral-900/40 p-3 rounded border border-neutral-900 text-[10px] leading-relaxed text-neutral-500 text-start space-y-1">
                  <div className="font-semibold text-neutral-400 flex items-center gap-1 font-mono uppercase text-[9px] tracking-wide">
                    <Info className="w-3.5 h-3.5 text-neutral-500" />
                    Configure system credentials
                  </div>
                  <ol className="list-decimal pl-4.5 space-y-1 leading-normal text-[10px] text-neutral-500 font-sans">
                    <li>Click the <strong>Settings</strong> gear (top right of Google AI Studio).</li>
                    <li>Add/update these environment variables:
                      <ul className="list-disc pl-3 mt-0.5 space-y-0.5 text-neutral-600">
                        <li><code className="text-gray-400 font-mono">SMTP_HOST</code>: (e.g. <code className="bg-black/40 px-1 py-0.5 rounded text-[10px]">smtp.gmail.com</code>)</li>
                        <li><code className="text-gray-400 font-mono">SMTP_PORT</code>: (<code className="bg-black/40 px-1 py-0.5 rounded text-[10px]">587</code>)</li>
                        <li><code className="text-gray-400 font-mono">SMTP_USER</code>: (e.g. your Gmail handle)</li>
                        <li><code className="text-gray-400 font-mono">SMTP_PASS</code>: (16-char Google App Password)</li>
                      </ul>
                    </li>
                    <li>For Gmail, generate a <strong>16-character App Password</strong> from your Google Account &rarr; Security &rarr; 2-step Verification &rarr; App Passwords. Standard Google passwords will fail automatically.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* LEADS LIST MAIN PANEL (8 COLS / SPREADSHEET-LIKE LEAD MANAGEMENT INDEX) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* FILTERS & SEARCH INDEX PANEL */}
              <div className="bg-neutral-950 border border-neutral-900 p-5 space-y-4 shadow-sm rounded-lg">
                
                <div className="flex flex-col md:flex-row gap-3">
                  {/* Search query input */}
                  <div className="flex-1 relative">
                    <Search className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search full name, email, country, subject, time..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-black border border-neutral-800 rounded text-xs pl-9 pr-8 py-2.5 text-white outline-none focus:border-neutral-500 transition-all placeholder:text-neutral-600 font-mono"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Status Dropdown Filter */}
                  <div className="flex items-center gap-2 bg-black border border-neutral-850 px-2.5 py-1 rounded">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase shrink-0">Status:</span>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-black text-[11px] text-white font-mono outline-none border-none cursor-pointer pr-4"
                    >
                      <option value="all">ALL STATUSES</option>
                      <option value="New">NEW</option>
                      <option value="Contacted">CONTACTED</option>
                      <option value="In Progress">IN PROGRESS</option>
                      <option value="Converted">CONVERTED</option>
                      <option value="Closed">CLOSED</option>
                    </select>
                  </div>

                  {/* EXPORT TO EXCEL BUTTON */}
                  <button
                    onClick={() => {
                      // Custom JSON client-side spreadsheet downloader
                      try {
                        const exportData = filteredLeads.map((lead, idx) => {
                          let cleanSub = "N/A";
                          try {
                            if (lead.timestamp) cleanSub = new Date(lead.timestamp).toLocaleString();
                          } catch (e) {}

                          return {
                            "Lead ID": lead.id,
                            "Submission Date": cleanSub,
                            "Inquiry Type": lead.type.toUpperCase(),
                            "Client Name": lead.data.name || `${lead.data.firstName || ""} ${lead.data.lastName || ""}`.trim() || "N/A",
                            "Email Address": lead.data.email,
                            "Phone Number": lead.data.phone || "N/A",
                            "Country / Region": lead.data.country || "N/A",
                            "Category / Subject": lead.type === "project" ? lead.data.category : lead.type === "contact" ? lead.data.subject : "Schedule Consultation Call",
                            "Target Date": lead.data.date || "N/A",
                            "Target Time Slot": lead.data.time || "N/A",
                            "Preference Timeframe": lead.data.preferTime || "N/A",
                            "Contact Priority": lead.data.contactPriority || "N/A",
                            "Requirements / Message Details": lead.data.requirements || lead.data.notes || lead.data.message || "",
                            "Tracking Status": lead.status || "New"
                          };
                        });

                        const worksheet = XLSX.utils.json_to_sheet(exportData);
                        const workbook = XLSX.utils.book_new();
                        XLSX.utils.book_append_sheet(workbook, worksheet, "Startup Bookings Index");

                        // Format column widths beautifully
                        const col_widths = exportData.reduce((acc, row) => {
                          Object.keys(row).forEach((key) => {
                            const val = String((row as any)[key] || "");
                            acc[key] = Math.max(acc[key] || 10, val.length + 2);
                          });
                          return acc;
                        }, {} as Record<string, number>);
                        worksheet["!cols"] = Object.keys(col_widths).map((key) => ({
                          wch: Math.min(col_widths[key], 45)
                        }));

                        XLSX.writeFile(workbook, `leads_export_by_saqib_${new Date().toISOString().slice(0, 10)}.xlsx`);
                        showToast("Spreadsheet compiled and downloaded to Excel!");
                      } catch (err: any) {
                        showToast(`Excel generation crash: ${err.message}`);
                      }
                    }}
                    className="bg-[#217346] hover:bg-[#1a5b37] text-white px-3.5 py-2 text-xs font-bold rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Export currently filtered inquiries to MS Excel worksheet (.xlsx)"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Excel Export</span>
                  </button>
                </div>

                {/* Segments filtering block */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-neutral-900">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-[10px] font-mono uppercase text-neutral-500 mr-2 flex items-center gap-1">
                      <Filter className="w-3.5 h-3.5 stroke-[1.5]" /> Segments:
                    </span>
                    
                    <button
                      onClick={() => setFilterType("all")}
                      className={`px-3 py-1 font-mono hover:scale-105 transition-all text-[11px] ${
                        filterType === "all" 
                          ? "bg-white text-black font-extrabold" 
                          : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800"
                      }`}
                    >
                      All ({leads.length})
                    </button>

                    <button
                      onClick={() => setFilterType("project")}
                      className={`px-3 py-1 font-mono hover:scale-105 transition-all text-[11px] ${
                        filterType === "project" 
                          ? "bg-amber-500 text-black font-extrabold" 
                          : "bg-neutral-900 text-neutral-400 hover:bg-amber-500/10 hover:text-amber-400"
                      }`}
                    >
                      Projects ({projectLeadsCount})
                    </button>

                    <button
                      onClick={() => setFilterType("schedule")}
                      className={`px-3 py-1 font-mono hover:scale-105 transition-all text-[11px] ${
                        filterType === "schedule" 
                          ? "bg-blue-500 text-white font-extrabold" 
                          : "bg-neutral-900 text-neutral-400 hover:bg-blue-500/10 hover:text-blue-400"
                      }`}
                    >
                      Calls ({scheduleLeadsCount})
                    </button>

                    <button
                      onClick={() => setFilterType("contact")}
                      className={`px-3 py-1 font-mono hover:scale-105 transition-all text-[11px] ${
                        filterType === "contact" 
                          ? "bg-emerald-500 text-black font-extrabold" 
                          : "bg-neutral-900 text-neutral-400 hover:bg-emerald-500/10 hover:text-emerald-400"
                      }`}
                    >
                      Directs ({contactLeadsCount})
                    </button>
                  </div>

                  <span className="text-[10.5px] font-mono text-neutral-550 italic">
                    Showing {filteredLeads.length} of {leads.length} recorded items
                  </span>
                </div>
              </div>

              {/* ACTIONS, BULK ACTIONS & REFRESH RAIL */}
              <div className="flex justify-between items-center bg-neutral-950 p-4 border border-neutral-900 rounded-lg">
                <div className="flex items-center gap-3">
                  <h3 className="text-xs uppercase font-mono tracking-wider text-[#D9D9D9] font-medium flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-neutral-450" /> Client Database Console
                  </h3>
                  
                  <button
                    onClick={() => {
                      setRefreshTrigger(p => p + 1);
                      showToast("Inquiry entries refreshed!");
                    }}
                    disabled={loading}
                    className="p-1.5 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 hover:text-white rounded transition-colors"
                    title="Force reload records"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-amber-500" : ""}`} />
                  </button>
                </div>

                {leads.length > 0 && (
                  <button
                    onClick={handleClearAllLeads}
                    className="text-[10px] font-mono text-red-400 hover:text-red-300 hover:underline flex items-center gap-1 bg-red-950/20 border border-red-900/30 px-3 py-1.5 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    Purge Database records
                  </button>
                )}
              </div>

              {/* LIVE LEADS REAL TABLE DISPLAY AND RENDERING */}
              {loading && leads.length === 0 ? (
                <div className="p-16 border border-neutral-900 bg-neutral-950/20 text-center rounded-lg space-y-3">
                  <RefreshCw className="w-8 h-8 animate-spin text-amber-500 mx-auto" strokeWidth={1.5} />
                  <p className="text-xs font-mono text-neutral-400">Loading secure administrative index...</p>
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="p-16 border border-dashed border-neutral-900 bg-neutral-950/10 text-center rounded-lg flex flex-col items-center justify-center space-y-2">
                  <AlertTriangle className="w-8 h-8 text-neutral-750 stroke-[1.2]" />
                  <h4 className="text-sm font-light text-neutral-400">No leads found matching query patterns</h4>
                  <p className="text-xs text-neutral-600 max-w-xs font-light font-mono">
                    Check your segment selector filters, status configurations, or text searches.
                  </p>
                </div>
              ) : (
                <div className="bg-neutral-950 border border-neutral-900 shadow rounded-lg overflow-hidden">
                  
                  {/* RESPONSIVE TABLE FOR DESKTOP VIEWS */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-neutral-900 bg-black text-[10.5px] font-mono text-neutral-500 uppercase tracking-widest">
                          <th className="py-3 px-4 font-medium">Type</th>
                          <th className="py-3 px-4 font-medium">Inquirer / Lead details</th>
                          <th className="py-3 px-4 font-medium">Subject / Service Scope</th>
                          <th className="py-3 px-4 font-medium">Schedule Details</th>
                          <th className="py-3 px-4 font-medium text-center">Status badge</th>
                          <th className="py-3 px-4 font-medium text-right">Inspect</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-900 align-middle">
                        {filteredLeads.map((lead) => {
                          const nameLabel = lead.data.name || `${lead.data.firstName || ""} ${lead.data.lastName || ""}`.trim() || "N/A";
                          const activeStatus = lead.status || "New";

                          // Color configurations
                          let typeBadge = "text-neutral-400 bg-neutral-900/40 border-neutral-800";
                          if (lead.type === "project") typeBadge = "text-amber-400 bg-amber-950/20 border-amber-900/20";
                          if (lead.type === "schedule") typeBadge = "text-blue-400 bg-blue-954/30 border-blue-900/20";
                          if (lead.type === "contact") typeBadge = "text-emerald-400 bg-emerald-954/20 border-emerald-900/20";

                          let statusSelectStyle = "bg-neutral-900 border-neutral-800 text-neutral-400";
                          if (activeStatus === "New") statusSelectStyle = "bg-purple-950/30 border-purple-900/30 text-purple-400 font-bold";
                          if (activeStatus === "Contacted") statusSelectStyle = "bg-yellow-950/30 border-yellow-900/35 text-yellow-500 font-bold";
                          if (activeStatus === "In Progress") statusSelectStyle = "bg-indigo-950/30 border-indigo-900/20 text-indigo-400 font-bold";
                          if (activeStatus === "Converted") statusSelectStyle = "bg-emerald-950/30 border-emerald-900/20 text-emerald-400 font-bold";
                          if (activeStatus === "Closed") statusSelectStyle = "bg-neutral-900 border-neutral-800 text-neutral-500 font-normal";

                          return (
                            <tr key={lead.id} className="hover:bg-neutral-900/40 transition-colors text-xs">
                              
                              {/* TYPE */}
                              <td className="py-3 px-4">
                                <span className={`text-[9.5px] font-mono tracking-wider font-extrabold px-2 py-0.5 border rounded uppercase ${typeBadge}`}>
                                  {lead.type}
                                </span>
                                <div className="text-[10px] font-mono text-neutral-600 mt-1">{lead.id}</div>
                              </td>

                              {/* CLIENT PROFILE */}
                              <td className="py-3 px-4 space-y-0.5 max-w-[200px] truncate">
                                <div className="font-semibold text-white tracking-wide truncate">{nameLabel}</div>
                                <div className="text-[11px] text-neutral-400 block hover:underline truncate">
                                  <a href={`mailto:${lead.data.email}`}>{lead.data.email}</a>
                                </div>
                                {lead.data.phone && (
                                  <div className="text-[10px] text-neutral-500 font-mono tracking-tight">{lead.data.phone}</div>
                                )}
                              </td>

                              {/* SUBJECT / SERVICE */}
                              <td className="py-3 px-4">
                                {lead.type === "project" ? (
                                  <div>
                                    <div className="font-semibold text-amber-400">{lead.data.category}</div>
                                    <div className="text-[10.5px] text-neutral-400 mt-0.5">Budget: <strong className="text-white font-mono">{lead.data.budget || "Unspecified"}</strong></div>
                                  </div>
                                ) : lead.type === "schedule" ? (
                                  <div className="font-mono text-blue-400 font-semibold text-[11px]">Consultation Call</div>
                                ) : (
                                  <div>
                                    <div className="text-white font-medium italic">"{lead.data.subject || "No Subject"}"</div>
                                  </div>
                                )}
                              </td>

                              {/* DATE & TIME TARGETS */}
                              <td className="py-3 px-4 font-mono text-[11px]">
                                {lead.type === "schedule" ? (
                                  <div className="space-y-0.5">
                                    <span className="text-blue-300 font-bold flex items-center gap-1">
                                      <Calendar className="w-3 h-3 text-blue-500" /> {lead.data.date}
                                    </span>
                                    <span className="text-neutral-350 text-[10px] block font-light flex items-center gap-1">
                                      <Clock className="w-3 h-3 text-neutral-600" /> {lead.data.time}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="text-neutral-500 font-light italic">
                                    {lead.timestamp ? new Date(lead.timestamp).toLocaleDateString() : "N/A"}
                                  </div>
                                )}
                              </td>

                              {/* STATUS BADGED SELECT CONTROLLER */}
                              <td className="py-3 px-4 text-center">
                                <div className="inline-block relative">
                                  <select
                                    value={activeStatus}
                                    onChange={(e) => handleLeadStatusUpdate(lead.id, e.target.value)}
                                    className={`appearance-none font-mono text-[10px] text-center uppercase tracking-wider px-3 py-1 border rounded cursor-pointer pr-5 outline-none focus:ring-1 focus:ring-neutral-400 ${statusSelectStyle}`}
                                  >
                                    <option value="New">NEW ★</option>
                                    <option value="Contacted">CONTACTED</option>
                                    <option value="In Progress">IN PROGRESS</option>
                                    <option value="Converted">CONVERTED ✔</option>
                                    <option value="Closed">CLOSED ✗</option>
                                  </select>
                                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 text-[8px]">▼</span>
                                </div>
                              </td>

                              {/* ACTIONS */}
                              <td className="py-3 px-4 text-right">
                                <button
                                  onClick={() => setLeadDetailsModal(lead)}
                                  className="p-1.5 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 bg-black text-white hover:text-amber-400 transition-all rounded"
                                  title="Inspect complete client message"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                              </td>

                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* MOBILE LIST LAYOUT COMPONENT */}
                  <div className="block md:hidden divide-y divide-neutral-905 space-y-4 p-4 max-h-[70vh] overflow-y-auto">
                    {filteredLeads.map((lead) => {
                      const nameLabel = lead.data.name || `${lead.data.firstName || ""} ${lead.data.lastName || ""}`.trim() || "N/A";
                      const activeStatus = lead.status || "New";

                      return (
                        <div key={lead.id} className="space-y-3 pt-3.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-neutral-500">ID: {lead.id}</span>
                            <span className="text-[10px] font-mono uppercase bg-neutral-900 text-neutral-400 px-2.5 py-0.5 border border-neutral-850">
                              {lead.type}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h4 className="text-[13px] font-bold text-white pr-2 block">{nameLabel}</h4>
                            <p className="text-xs text-neutral-400">{lead.data.email}</p>
                            {lead.data.phone && <p className="text-[11px] text-neutral-500 font-mono">{lead.data.phone}</p>}
                          </div>

                          <div className="p-2.5 bg-neutral-900/40 border border-neutral-900 rounded text-[11px] grid grid-cols-2 gap-2 text-neutral-350">
                            <div>
                              <span className="text-[9px] text-neutral-500 font-mono block uppercase">Service / Topic:</span>
                              <span className="text-white truncate block">
                                {lead.type === "project" ? lead.data.category : lead.type === "contact" ? lead.data.subject : "Consultation Call"}
                              </span>
                            </div>
                            {lead.type === "schedule" && (
                              <div>
                                <span className="text-[9px] text-neutral-500 font-mono block uppercase">Schedule target:</span>
                                <span className="text-blue-400 block font-mono text-[11px]">{lead.data.date} {lead.data.time}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            {/* Mobile inline state toggler */}
                            <select
                              value={activeStatus}
                              onChange={(e) => handleLeadStatusUpdate(lead.id, e.target.value)}
                              className="bg-black border border-neutral-800 text-[10.5px] font-mono uppercase text-neutral-300 px-2 py-1 rounded"
                            >
                              <option value="New">NEW</option>
                              <option value="Contacted">CONTACTED</option>
                              <option value="In Progress">IN PROGRESS</option>
                              <option value="Converted">CONVERTED</option>
                              <option value="Closed">CLOSED</option>
                            </select>

                            <button
                              onClick={() => setLeadDetailsModal(lead)}
                              className="text-xs text-amber-500 hover:underline flex items-center gap-1 font-mono uppercase tracking-tight"
                            >
                              Inspect details <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

            </div>

          </div>

        </main>
      )}

      {/* FOOTER */}
      <footer className="mt-auto border-t border-neutral-900 bg-neutral-950/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left sm:flex justify-between items-center text-[11px] text-neutral-600 font-mono">
          <span>Logged in as: {localStorage.getItem("saqib_admin_passcode") ? "Saqib (CEO)" : "Guest Session"}</span>
          <span className="mt-2 sm:mt-0 block">Database linked: {isMongoConnected ? "🟢 MongoDB Active State" : "⚠️ Offline InMemory Buffer"}</span>
        </div>
      </footer>

      {/* DYNAMIC TOAST ALERTS OVERLAY */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-55 bg-neutral-950 text-white border-2 border-neutral-800 p-4 shadow-2xl rounded max-w-sm flex items-center justify-between gap-3 animate-slide-up-fade font-sans">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-xs text-neutral-200 tracking-wide">{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage("")}
            className="text-neutral-500 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* HIGH-FIDELITY INQUIRY DETAIL MODAL SCREEN */}
      {leadDetailsModal && (() => {
        const lead = leadDetailsModal;
        const nameLabel = lead.data.name || `${lead.data.firstName || ""} ${lead.data.lastName || ""}`.trim() || "N/A";
        const cleanDateStr = lead.timestamp ? new Date(lead.timestamp).toLocaleString() : "N/A";
        return (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-neutral-950 border border-neutral-850 max-w-xl w-full p-8 rounded-lg shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neutral-900 via-amber-500 to-neutral-900" />

              {/* Close Button */}
              <button
                onClick={() => setLeadDetailsModal(null)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white p-2 hover:bg-neutral-900 rounded"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="pb-4 border-b border-neutral-900 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase bg-neutral-900 border border-neutral-805 text-neutral-400 px-3 py-0.5 rounded tracking-widest font-extrabold">
                    {lead.type}
                  </span>
                  <span className="text-[10.5px] font-mono text-neutral-500">Inquiry ID: {lead.id}</span>
                </div>
                <h3 className="text-xl font-light text-white tracking-wide">{nameLabel}</h3>
                <span className="text-[10.5px] font-mono text-neutral-500 block">Submitted at: {cleanDateStr}</span>
              </div>

              {/* Body particulars */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                
                {/* Email */}
                <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded">
                  <span className="text-[9px] font-mono text-neutral-500 block uppercase">Email Address</span>
                  <a href={`mailto:${lead.data.email}`} className="text-white hover:underline truncate block">
                    {lead.data.email}
                  </a>
                </div>

                {/* Country */}
                <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded">
                  <span className="text-[9px] font-mono text-neutral-500 block uppercase">Country / Geography</span>
                  <span className="text-neutral-200 font-medium block">
                    {lead.data.country || "N/A"}
                  </span>
                </div>

                {/* Optional Phone / Preference */}
                {lead.data.phone && (
                  <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-2 sm:col-span-1">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase">Phone Number</span>
                    <span className="text-white block font-mono">{lead.data.phone || "N/A"}</span>
                  </div>
                )}

                {lead.data.preferTime && (
                  <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-2 sm:col-span-1">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase">Best Contact Timeframe</span>
                    <span className="text-neutral-300 block">{lead.data.preferTime}</span>
                  </div>
                )}

                {lead.data.contactPriority && (
                  <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-2">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase">Preferred reach-out channel</span>
                    <span className="text-amber-400 font-semibold block">{lead.data.contactPriority}</span>
                  </div>
                )}

                {/* Category Spec */}
                {lead.type === "project" && (
                  <>
                    <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-1">
                      <span className="text-[9px] font-mono text-neutral-500 block uppercase">Category Scope</span>
                      <span className="text-amber-500 font-bold block">{lead.data.category}</span>
                    </div>
                    <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-1">
                      <span className="text-[9px] font-mono text-neutral-500 block uppercase">Funding Estimate</span>
                      <span className="text-white font-mono font-medium block">{lead.data.budget}</span>
                    </div>
                  </>
                )}

                {/* Consultation Details */}
                {lead.type === "schedule" && (
                  <>
                    <div className="space-y-1 bg-amber-950/20 p-3 border border-amber-900/30 rounded col-span-1">
                      <span className="text-[9px] font-mono text-amber-550 block uppercase font-black">Call Target Date</span>
                      <span className="text-white font-bold block">{lead.data.date}</span>
                    </div>
                    <div className="space-y-1 bg-amber-950/20 p-3 border border-amber-900/30 rounded col-span-1">
                      <span className="text-[9px] font-mono text-amber-550 block uppercase font-black">Call Timeslot</span>
                      <span className="text-white font-mono block">{lead.data.time}</span>
                    </div>
                  </>
                )}

                {/* Direct Message Subject */}
                {lead.type === "contact" && (
                  <div className="space-y-1 bg-black p-3 border border-neutral-900 rounded col-span-2">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase">Subject Line</span>
                    <span className="text-emerald-400 font-medium font-mono">{lead.data.subject}</span>
                  </div>
                )}

                {/* Core message text block */}
                {(lead.data.requirements || lead.data.notes || lead.data.message) && (
                  <div className="space-y-1.5 bg-neutral-900 p-4 border border-neutral-850 rounded col-span-2 border-l-2 border-l-amber-500">
                    <span className="text-[9px] font-mono text-neutral-450 block uppercase font-bold">Requirements / Project Scope / Custom Message:</span>
                    <p className="text-xs text-neutral-250 italic whitespace-pre-wrap leading-relaxed">
                      "{lead.data.requirements || lead.data.notes || lead.data.message}"
                    </p>
                  </div>
                )}

              </div>

              {/* Status footer with tracking dropdown in modal */}
              <div className="pt-4 border-t border-neutral-900 flex justify-between items-center text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-neutral-500 font-mono text-[10px]">CURRENT TRACKING STATUS:</span>
                  <select
                    value={lead.status || "New"}
                    onChange={(e) => {
                      handleLeadStatusUpdate(lead.id, e.target.value);
                      setLeadDetailsModal((current) => current ? { ...current, status: e.target.value as any } : null);
                    }}
                    className="bg-black border border-neutral-850 text-white font-mono px-2 py-1 rounded"
                  >
                    <option value="New">NEW</option>
                    <option value="Contacted">CONTACTED</option>
                    <option value="In Progress">IN PROGRESS</option>
                    <option value="Converted">CONVERTED</option>
                    <option value="Closed">CLOSED</option>
                  </select>
                </div>

                <button
                  onClick={() => setLeadDetailsModal(null)}
                  className="bg-white hover:bg-[#D1D1D1] text-black text-[11px] font-mono font-bold px-4 py-2 uppercase rounded transition-colors"
                >
                  Close index details
                </button>
              </div>

            </div>
          </div>
        );
      })()}

    </div>
  );
}
