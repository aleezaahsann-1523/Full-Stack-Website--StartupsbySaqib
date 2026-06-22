import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
const API_URL = import.meta.env.VITE_API_URL;
import { X, RefreshCw, Trash2, Mail, Phone, Calendar, Clipboard, CheckCircle, Search, ToggleLeft } from "lucide-react";

interface LeadsDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  refreshTrigger: number;
}

export default function LeadsDashboard({ isOpen, onClose, refreshTrigger }: LeadsDashboardProps) {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const fetchLeads = async () => {
    setLoading(true);
    try {
     const API_URL = import.meta.env.VITE_API_URL;

const res = await fetch(`${API_URL}/api/leads`);
      const data = await res.json();
      if (data.success) {
        // Sort newest first
        setLeads(data.leads.reverse());
      }
    } catch (err) {
      console.error("Error reading backend leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen, refreshTrigger]);

  const clearLeads = async () => {
    if (!window.confirm("Are you sure you want to clear the lead log database? This action is permanent!")) return;
    try {
      const res = await fetch(`${API_URL}/api/leads/clear`, {
  method: "POST"
});
      const data = await res.json();
      if (data.success) {
        setLeads([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      search === "" ||
      JSON.stringify(lead.data).toLowerCase().includes(search.toLowerCase()) ||
      lead.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterType === "all" || lead.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="leads-drawer" className="fixed inset-y-0 right-0 z-50 w-full max-w-xl flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs cursor-pointer z-40"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative h-full w-full bg-neutral-950 border-l border-neutral-800 flex flex-col shadow-2xl z-50 text-white"
          >
            {/* Header */}
            <div className="p-6 border-b border-neutral-900 bg-neutral-900/60 flex items-center justify-between">
              <div>
                <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Administrative Console</span>
                <h3 className="text-xl font-serif font-light text-white tracking-wide">Leads & Inquiries Hub</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="btn-refresh-leads"
                  onClick={fetchLeads}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-all"
                  title="Refresh leads list"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                </button>
                <button
                  id="btn-close-leads"
                  onClick={onClose}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Subheader Filters */}
            <div className="p-4 bg-neutral-950 border-b border-neutral-900 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                <input
                  id="input-leads-search"
                  type="text"
                  placeholder="Query names, emails, service categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 focus:ring-0"
                />
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["all", "project", "schedule", "contact"].map((t) => (
                  <button
                    id={`btn-filter-${t}`}
                    key={t}
                    onClick={() => setFilterType(t)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all border ${
                      filterType === t
                        ? "bg-white border-white text-black font-semibold"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white"
                    }`}
                  >
                    {t === "all" ? "All Entries" : t === "project" ? "Proposals" : t === "schedule" ? "Calls" : "Messages"}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Lead list container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {filteredLeads.length === 0 ? (
                <div className="h-48 flex flex-col items-center justify-center text-center p-6 border border-dashed border-neutral-900 rounded-xl">
                  <Clipboard className="w-8 h-8 text-neutral-600 mb-2 stroke-[1.5]" />
                  <p className="text-xs text-neutral-400">No matching inquiries found.</p>
                  <p className="text-[10px] text-neutral-600 mt-1">Submit the contact, schedule, or project forms to see them compiled live!</p>
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-3 hover:border-neutral-700 transition-colors"
                  >
                    {/* Entry Badges */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] text-neutral-500 tracking-wide">{lead.id}</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full ${
                          lead.type === "project" 
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" 
                            : lead.type === "schedule"
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        }`}>
                          {lead.type}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-sans">
                          {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>

                    {/* Content Fields based on type */}
                    <div className="space-y-1.5 text-xs">
                      {lead.type === "project" && (
                        <>
                          <p><strong className="text-neutral-400">Client:</strong> {lead.data.firstName} {lead.data.lastName}</p>
                          <p><strong className="text-neutral-400">Email:</strong> {lead.data.email}</p>
                          <p><strong className="text-neutral-400">Category:</strong> {lead.data.category}</p>
                          <p><strong className="text-neutral-400">Budget (PKR):</strong> {lead.data.budget || "Not Specified"}</p>
                          {lead.data.requirements && (
                            <div className="mt-2 p-2 bg-neutral-950 border border-neutral-800 rounded text-[11px] text-neutral-300 italic">
                              "{lead.data.requirements}"
                            </div>
                          )}
                        </>
                      )}

                      {lead.type === "schedule" && (
                        <>
                          <p><strong className="text-neutral-400">Person:</strong> {lead.data.name}</p>
                          <p><strong className="text-neutral-400">Email:</strong> {lead.data.email}</p>
                          <p><strong className="text-neutral-400">Date:</strong> {lead.data.date}</p>
                          <p><strong className="text-neutral-400">Time Slot:</strong> {lead.data.time}</p>
                          {lead.data.notes && (
                            <div className="mt-2 p-2 bg-neutral-950 border border-neutral-800 rounded text-[11px] text-neutral-300 italic">
                              "{lead.data.notes}"
                            </div>
                          )}
                        </>
                      )}

                      {lead.type === "contact" && (
                        <>
                          <p><strong className="text-neutral-400">Name:</strong> {lead.data.name}</p>
                          <p><strong className="text-neutral-400">Email:</strong> {lead.data.email}</p>
                          <p><strong className="text-neutral-400">Subject:</strong> {lead.data.subject}</p>
                          <p><strong className="text-neutral-400">Message:</strong></p>
                          <div className="mt-1 p-2 bg-neutral-950 border border-neutral-800 rounded text-[11px] text-neutral-300 whitespace-pre-wrap">
                            {lead.data.message}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Admin controls */}
            <div className="p-4 bg-neutral-900 border-t border-neutral-900 flex items-center justify-between">
              <span className="text-[10px] text-neutral-500 font-mono">
                Total Submissions: {leads.length}
              </span>
              {leads.length > 0 && (
                <button
                  id="btn-clear-leads-db"
                  onClick={clearLeads}
                  className="text-xs text-red-400 hover:text-red-300 font-mono flex items-center gap-1 hover:bg-red-500/10 px-2.5 py-1 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Reset Logs
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
