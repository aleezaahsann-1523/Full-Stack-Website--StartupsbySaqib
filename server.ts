import express from "express";
import path from "path";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import dns from "dns";
import cors from "cors";

// Resolve common local / container DNS SRV querySrv ECONNREFUSED challenges by querying Google DNS
try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
  console.log("🟢 [DNS Setup] Custom DNS system set to Google DNS to optimize SRV connection resolves.");
} catch (dnsErr: any) {
  console.warn("⚠️ [DNS Setup] Failed to bind custom DNS servers, using environment defaults:", dnsErr.message);
}

dotenv.config();

// Globally disable TLS reject unauthorized to prevent proxy environments or self-signed certificate chains from breaking Gmail outbounds
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const app = express();
const PORT = 3000;

// Enable Cross-Origin Resource Sharing (CORS) with support for custom admin authentication headers
app.use(cors({
  origin: (origin, callback) => {
    // Dynamically approve origin to support local dev, preview iFrames, and Vercel domains smoothly
    return callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-admin-key", "X-Admin-Key"]
}));

// Lead interface definition
interface Lead {
  id: string;
  type: "project" | "schedule" | "contact";
  timestamp: string;
  data: any;
  status?: string;
}

// In-memory fallback lead database
const leads: Lead[] = [];

// In-memory fallback blocked dates store
const blockedDatesInMemory = new Set<string>();
const blockedDatesInMemoryDetailed: Array<{ date: string; blockedEntirely: boolean; slots: string[] }> = [];

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 11).toUpperCase();

// --- ADMIN SECURITY SYSTEM (Only Saqib can view database leads) ---
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "SAQIB786";

function getAdminCookie(cookieHeader: string | undefined): string | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(";").reduce((acc, c) => {
    const parts = c.trim().split("=");
    if (parts.length >= 2) {
      const key = parts[0];
      const val = parts.slice(1).join("=");
      acc[key] = val;
    }
    return acc;
  }, {} as Record<string, string>);
  return cookies["admin_session"] || null;
}

function verifyAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const headerKey = req.headers["x-admin-key"] || req.headers["X-Admin-Key"];
  const queryKey = req.query.adminKey || req.query.adminkey;
  const cookieKey = getAdminCookie(req.headers.cookie);
  
  // Decide which key was provided (strict precedence, no bypass)
  let providedKey = "";
  if (headerKey) {
    providedKey = String(headerKey).trim();
  } else if (queryKey) {
    providedKey = String(queryKey).trim();
  } else if (cookieKey) {
    providedKey = String(cookieKey).trim();
  }

  // Get administrative passcode from env, fallback to "SAQIB786"
  let envPass = process.env.ADMIN_PASSCODE;
  if (!envPass || envPass.trim() === "" || envPass === "undefined" || envPass === "null") {
    envPass = "SAQIB786";
  }
  envPass = envPass.trim();

  // Guard against any empty, null, or undefined login key attempts matching fallback environment variables
  if (!providedKey || providedKey === "undefined" || providedKey === "null") {
    console.warn("❌ [Admin Security] Access Blocked: No administrative passcode was provided in headers or cookiestore.");
    return res.status(401).json({ success: false, error: "Access Denied: Administrative passcode is required!" });
  }

  if (providedKey === envPass) {
    return next();
  }

  console.warn(`❌ [Admin Security] Access Denied: Match failure for passcode "${providedKey}".`);
  res.status(401).json({ success: false, error: "Access Denied: Invalid Administrative Passcode!" });
}

// --- MONGOOSE / MONGODB INTEGRATION ---
const MONGO_URI = process.env.MONGO_URI;
let isMongoConnected = false;

const LeadSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  type: { type: String, required: true, enum: ["project", "schedule", "contact"] },
  timestamp: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  status: { type: String, default: "New", enum: ["New", "Contacted", "In Progress", "Converted", "Closed"] },
});

const BlockedDateSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true },
  blockedEntirely: { type: Boolean, default: true },
  slots: { type: [String], default: [] },
});

// Avoid model recompilation errors in hot-reloads
const LeadModel = mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
const BlockedDateModel = mongoose.models.BlockedDate || mongoose.model("BlockedDate", BlockedDateSchema);

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("💚 [MongoDB] Connected successfully via Mongoose schemas!");
      isMongoConnected = true;
    })
    .catch((err) => {
      console.error("🔴 [MongoDB] Connection error, running in-memory fallback:", err.message);
    });
} else {
  console.log("ℹ️ [MongoDB] No MONGO_URI environment variable detected. Defaulting to safe in-memory lead store.");
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- SECURE CONSOLE/ADMIN ROUTES ---
const adminPaths = ["/admin", "/admin-panel", "/portal", "/saqib", "/admin/", "/admin-panel/", "/portal/", "/saqib/"];
app.all(adminPaths, (req, res, next) => {
  console.log(`🔒 [Admin Request] Method: ${req.method} | Path: ${req.path} | IP: ${req.ip}`);
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  
  // Delegate completely to the React SPA so the React AdminDashboard is rendered!
  if (process.env.NODE_ENV !== "production") {
    return next(); // Falls through to Vite middleware which serves index.html
  } else {
    return res.sendFile(path.join(process.cwd(), "dist", "index.html"));
  }
});

app.post("/admin/login", (req, res) => {
  const { passcode } = req.body;
  if (passcode === ADMIN_PASSCODE) {
    res.setHeader(
      "Set-Cookie",
      `admin_session=${ADMIN_PASSCODE}; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000` // 30 days
    );
    return res.json({ success: true });
  }
  res.status(401).json({ success: false, error: "Invalid administrative passcode!" });
});

app.post("/admin/logout", (req, res) => {
  res.setHeader(
    "Set-Cookie",
    "admin_session=deleted; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"
  );
  res.json({ success: true });
});

// API: Get all leads (for the admin dashboard, protected with admin security check)
app.get("/api/leads", verifyAdmin, async (req, res) => {
  try {
    if (isMongoConnected) {
      const dbLeads = await LeadModel.find().sort({ timestamp: -1 });
      return res.json({ success: true, leads: dbLeads, isMongoConnected: true });
    }
    res.json({ success: true, leads, isMongoConnected: false });
  } catch (err: any) {
    console.error("Error fetching leads:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Get SMTP verification status for Saqib's diagnosability panel
app.get("/api/admin/smtp-status", verifyAdmin, async (req, res) => {
  const host = process.env.SMTP_HOST || "";
  const port = process.env.SMTP_PORT || "";
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";

  const configState = {
    SMTP_HOST: host,
    SMTP_PORT: port,
    SMTP_USER: user,
    SMTP_PASS_LENGTH: pass ? pass.trim().replace(/^["']|["']$/g, "").length : 0,
  };

  const transporter = createTransporter();
  if (!transporter) {
    return res.json({
      success: false,
      error: "SMTP transporter could not be created. One or more required environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS) are missing or blank.",
      configState
    });
  }

  try {
    // Verify SMTP connection and login with short timeout
    await Promise.race([
      transporter.verify(),
      new Promise((_, reject) => setTimeout(() => reject(new Error("SMTP Verification timed out after 8 seconds.")), 8000))
    ]);

    return res.json({
      success: true,
      message: "SMTP Connection verified and authenticated successfully! Emails can be dispatched from this environment.",
      configState
    });
  } catch (verifyErr: any) {
    console.error("🔴 [SMTP Verify Error] Verification failed:", verifyErr);
    return res.json({
      success: false,
      error: `Verification failed: ${verifyErr.message || verifyErr}`,
      configState
    });
  }
});

// API: Dispatch a live test SMTP email
app.post("/api/admin/smtp-test", verifyAdmin, async (req, res) => {
  const transporter = createTransporter();
  if (!transporter) {
    return res.status(400).json({
      success: false,
      error: "SMTP transporter could not be created because environment configuration parameters are missing."
    });
  }

  const destinationInput = req.body.email || "startupsbysaqib@gmail.com";

  try {
    const mailOptions = {
      from: `"SMTP Diagnostic" <${process.env.SMTP_USER}>`,
      to: destinationInput,
      subject: "🧪 Startups By Saqib - SMTP Live Diagnostic Mail Test",
      html: `
        <div style="font-family: sans-serif; padding: 25px; color: #111; max-width: 600px; border: 1px solid #e5e7eb; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
          <div style="background-color: #10b981; color: white; padding: 15px 20px; border-radius: 8px 8px 0 0; font-weight: bold; font-size: 18px;">
            ✦ Live SMTP Test Success!
          </div>
          <div style="padding: 20px; line-height: 1.6;">
            <p>Greetings Saqib,</p>
            <p>You are receiving this because you triggered a live SMTP mailer test from your executive workspace on <strong>startupsbysaqib.com</strong>.</p>
            <p style="background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 12px; color: #14532d; font-family: monospace; font-size: 13px;">
              Configured SMTP Host: ${process.env.SMTP_HOST}<br>
              Configured SMTP Port: ${process.env.SMTP_PORT}<br>
              Sender Identity: ${process.env.SMTP_USER}
            </p>
            <p style="color: #4b5563; font-size: 14px;">
              Your SMTP credentials and Nodemailer configuration are verified and fully operational! Real-time notifications for New Projects and Consultations will now reach you instantly in the background.
            </p>
          </div>
          <div style="font-size: 11px; color: #9ca3af; margin-top: 40px; border-top: 1px solid #f3f4f6; padding-top: 15px; text-align: center;">
            Diagnostic dispatch time: ${new Date().toUTCString()}
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("🟢 [SMTP Test Success] Test email successfully delivered:", info.messageId);
    return res.json({
      success: true,
      message: `Diagnostic SMTP test mail successfully sent to ${destinationInput}! Message ID: ${info.messageId}`
    });
  } catch (err: any) {
    console.error("🔴 [SMTP Test Dispatch Error]:", err);
    return res.status(500).json({
      success: false,
      error: `Mailer dispatch failed: ${err.message || err}`
    });
  }
});

// API: Get all booked time slots with real-time double-booking prevention check
app.get("/api/bookings", async (req, res) => {
  try {
    if (isMongoConnected) {
      const dbLeads = await LeadModel.find({ type: "schedule" } as any);
      const booked = dbLeads.map((lead: any) => ({
        date: lead.data.date,
        time: lead.data.time,
      }));
      return res.json({ success: true, bookings: booked });
    }
    const booked = leads
      .filter((lead) => lead.type === "schedule")
      .map((lead) => ({
        date: lead.data.date,
        time: lead.data.time,
      }));
    res.json({ success: true, bookings: booked });
  } catch (err: any) {
    console.error("Error retrieving bookings:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Clear leads (debugging helper, protected with admin security check)
app.post("/api/leads/clear", verifyAdmin, async (req, res) => {
  try {
    if (isMongoConnected) {
      await LeadModel.deleteMany({});
    }
    leads.length = 0;
    res.json({ success: true, message: "Leads successfully cleared!" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Get unavailable/blocked dates list (public for scheduler)
app.get("/api/unavailable-dates", async (req, res) => {
  try {
    if (isMongoConnected) {
      const dbDates = await BlockedDateModel.find();
      const dateStrings = dbDates
        .filter((item: any) => item.blockedEntirely !== false)
        .map((item: any) => item.date);
      return res.json({ 
        success: true, 
        dates: dateStrings, 
        detailedDates: dbDates 
      });
    }
    
    // In-memory fallback
    const dateStrings = Array.from(blockedDatesInMemory);
    return res.json({ 
      success: true, 
      dates: dateStrings, 
      detailedDates: blockedDatesInMemoryDetailed 
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Block a dynamic unavailable date or specific slots (protected with admin security check)
app.post("/api/unavailable-dates", verifyAdmin, async (req, res) => {
  try {
    const { date, blockedEntirely, slots } = req.body;
    if (!date) {
      return res.status(400).json({ success: false, error: "Date parameter is required." });
    }
    const upBlockedEntirely = blockedEntirely !== undefined ? blockedEntirely : true;
    const upSlots = Array.isArray(slots) ? slots : [];

    if (isMongoConnected) {
      await BlockedDateModel.findOneAndUpdate(
        { date } as any,
        { date, blockedEntirely: upBlockedEntirely, slots: upSlots } as any,
        { upsert: true, new: true } as any
      );
    } else {
      // Synchronize simple set
      if (upBlockedEntirely) {
        blockedDatesInMemory.add(date);
      } else {
        blockedDatesInMemory.delete(date);
      }
      // Synchronize detailed list
      const idx = blockedDatesInMemoryDetailed.findIndex((item) => item.date === date);
      if (idx > -1) {
        blockedDatesInMemoryDetailed[idx] = { date, blockedEntirely: upBlockedEntirely, slots: upSlots };
      } else {
        blockedDatesInMemoryDetailed.push({ date, blockedEntirely: upBlockedEntirely, slots: upSlots });
      }
    }
    res.json({ success: true, message: `Successfully configured blocks for date: ${date}` });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Unblock an unavailable date completely (protected with admin security check)
app.delete("/api/unavailable-dates", verifyAdmin, async (req, res) => {
  try {
    const { date } = req.body;
    if (!date) {
      return res.status(400).json({ success: false, error: "Date parameter is required." });
    }
    if (isMongoConnected) {
      await BlockedDateModel.deleteOne({ date } as any);
    } else {
      blockedDatesInMemory.delete(date);
      const idx = blockedDatesInMemoryDetailed.findIndex((item) => item.date === date);
      if (idx > -1) {
        blockedDatesInMemoryDetailed.splice(idx, 1);
      }
    }
    res.json({ success: true, message: `Successfully unblocked date: ${date}` });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Toggle specific slot blocking on a date (protected with admin security check)
app.post("/api/unavailable-dates/toggle-slot", verifyAdmin, async (req, res) => {
  try {
    const { date, slot } = req.body;
    if (!date || !slot) {
      return res.status(400).json({ success: false, error: "Date and slot are required." });
    }

    if (isMongoConnected) {
      let doc = await BlockedDateModel.findOne({ date } as any);
      if (!doc) {
        doc = new BlockedDateModel({ date, blockedEntirely: false, slots: [slot] });
      } else {
        const index = doc.slots.indexOf(slot);
        if (index > -1) {
          doc.slots.splice(index, 1);
        } else {
          doc.slots.push(slot);
        }
      }
      
      // If it is not blocked entirely and there are no slots left, delete the document
      if (!doc.blockedEntirely && doc.slots.length === 0) {
        await BlockedDateModel.deleteOne({ date } as any);
      } else {
        await doc.save();
      }
    } else {
      let idx = blockedDatesInMemoryDetailed.findIndex((item) => item.date === date);
      if (idx > -1) {
        const existing = blockedDatesInMemoryDetailed[idx];
        const index = existing.slots.indexOf(slot);
        if (index > -1) {
          existing.slots.splice(index, 1);
        } else {
          existing.slots.push(slot);
        }
        if (!existing.blockedEntirely && existing.slots.length === 0) {
          blockedDatesInMemoryDetailed.splice(idx, 1);
        }
      } else {
        blockedDatesInMemoryDetailed.push({
          date,
          blockedEntirely: false,
          slots: [slot]
        });
      }
    }

    res.json({ success: true, message: "Slot block status toggled successfully!" });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Update Lead Status (protected with admin security check)
app.post("/api/leads/:id/status", verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["New", "Contacted", "In Progress", "Converted", "Closed"];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status value provided." });
    }

    if (isMongoConnected) {
      const updated = await LeadModel.findOneAndUpdate(
        { id } as any,
        { status } as any,
        { new: true } as any
      );
      if (!updated) {
        return res.status(404).json({ success: false, error: "Lead/Booking record not found." });
      }
      return res.json({ success: true, lead: updated, message: "Status updated successfully!" });
    } else {
      const lead = leads.find((l) => l.id === id);
      if (!lead) {
        return res.status(404).json({ success: false, error: "Lead/Booking record not found in-memory." });
      }
      lead.status = status;
      return res.json({ success: true, lead, message: "Status updated successfully in-memory!" });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Helper for Nodemailer transport
function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  let pass = process.env.SMTP_PASS || "";

  // Trim spaces and quotes
  pass = pass.trim().replace(/^["']|["']$/g, "");

  console.log(`📬 [SMTP Config Check] Host: "${host}", Port: ${port}, User: "${user}", Pass provided?: ${!!pass} (Length: ${pass.length})`);

  if (host && user && pass) {
    const isGmail = host.includes("gmail.com") || user.includes("gmail.com");
    if (isGmail && pass.length !== 16) {
      console.warn(`⚠️ [SMTP Pass Warning] The Gmail App Password has ${pass.length} characters instead of the standard 16. This is highly likely to cause "Invalid login" or authentication failure. Please verify the 16-character code from Google.`);
    }

    // If the host is gmail, use optimized settings or direct service configurations
    if (isGmail) {
      console.log("🌸 [SMTP Transport] Detected Gmail email handle. Using optimized Google Service defaults.");
      return nodemailer.createTransport({
        service: "gmail",
        auth: { user, pass },
        tls: {
          rejectUnauthorized: false
        }
      });
    }

    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      tls: {
        rejectUnauthorized: false
      }
    });
  }
  console.warn("⚠️ [SMTP Config Check] SMTP configurations are incomplete. Mail delivery will be bypassed.");
  return null;
}

// API: Start Project
app.post("/api/start-project", async (req, res) => {
  try {
    const { firstName, lastName, email, category, budget, requirements, phone, country, preferTime, contactPriority } = req.body;

    if (!firstName || !lastName || !email || !category || !phone || !country) {
      return res.status(400).json({ success: false, error: "Missing required fields." });
    }

    const newLead: Lead = {
      id: "PROJ-" + generateId(),
      type: "project",
      timestamp: new Date().toISOString(),
      data: { firstName, lastName, email, category, budget, requirements, phone, country, preferTime, contactPriority },
      status: "New",
    };

    if (isMongoConnected) {
      await new LeadModel(newLead).save();
    } else {
      leads.push(newLead);
    }
    console.log("[Lead Received] Start Project:", newLead);

    // Try sending email via Nodemailer
    const transporter = createTransporter();
    if (transporter) {
      const mailOptions = {
        from: `"Startups By Saqib Website" <${process.env.SMTP_USER}>`,
        to: "startupsbysaqib@gmail.com",
        subject: `🔥 New Project Request: ${category} by ${firstName} ${lastName}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #111; max-width: 600px; border: 1px solid #eaeaea; border-radius: 8px;">
              <h2 style="border-bottom: 2px solid #111; padding-bottom: 10px; font-weight: normal;">New Project Inquiry</h2>
              <p><strong>Name:</strong> ${firstName} ${lastName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone Number:</strong> ${phone} (Country: ${country})</p>
              <p><strong>Preferred contact time:</strong> ${preferTime || "Not Specified"}</p>
              <p><strong>Contact method priority:</strong> ${contactPriority || "WhatsApp"}</p>
              <p><strong>Service Categories:</strong> ${category}</p>
              <p><strong>Estimated Budget:</strong> ${budget || "Not Specified"}</p>
              <p><strong>Additional Requirements:</strong></p>
              <div style="background-color: #f5f5f5; padding: 15px; border-radius: 4px; border-left: 4px solid #111; font-style: italic;">
                ${requirements || "No specifications provided."}
              </div>
              <p style="font-size: 11px; color: #888; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
                Sent from startupsbysaqib.com lead generation funnel.
              </p>
            </div>
          `,
        };
      console.log("📤 [SMTP] Dispatching project request email asynchronously in background...");
      transporter.sendMail(mailOptions)
        .then((result) => {
          console.log("🟢 [SMTP Success] Email dispatched successfully! Message ID:", result.messageId);
        })
        .catch((smtpErr: any) => {
          console.error("🔴 [SMTP Error] Email failed to send in /api/start-project:", smtpErr);
          const passLen = (process.env.SMTP_PASS || "").trim().replace(/^["']|["']$/g, "").length;
          if (passLen !== 16) {
            console.warn(`⚠️ [SMTP Password Warning] Your Gmail App Password has only ${passLen} / 16 letters. Standard Google App Passwords are 16 characters.`);
          }
        });
    }

    res.json({
      success: true,
      message: "Project request received successfully!",
      leadId: newLead.id,
    });
  } catch (error: any) {
    console.error("Error in start-project API:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// API: Schedule a Call (with strict Mongoose duplicate checker & dynamic date unavailablity check)
app.post("/api/schedule-call", async (req, res) => {
  try {
    const { name, email, date, time, notes, phone, country, preferTime, contactPriority } = req.body;

    if (!name || !email || !date || !time || !phone || !country) {
      return res.status(400).json({ success: false, error: "Missing required fields." });
    }

    // Check if the selected date or specific timeslot was blocked by CEO Saqib
    let isDateBlocked = false;
    let isSlotBlocked = false;
    if (isMongoConnected) {
      const blockedMatch = await BlockedDateModel.findOne({ date } as any);
      if (blockedMatch) {
        if (blockedMatch.blockedEntirely !== false) {
          isDateBlocked = true;
        } else if (blockedMatch.slots && blockedMatch.slots.includes(time)) {
          isSlotBlocked = true;
        }
      }
    } else {
      isDateBlocked = blockedDatesInMemory.has(date);
      const inMemoryMatch = blockedDatesInMemoryDetailed.find((item: any) => item.date === date);
      if (inMemoryMatch) {
        if (inMemoryMatch.blockedEntirely !== false) {
          isDateBlocked = true;
        } else if (inMemoryMatch.slots && inMemoryMatch.slots.includes(time)) {
          isSlotBlocked = true;
        }
      }
    }

    if (isDateBlocked) {
      return res.status(400).json({
        success: false,
        error: "Saqib is not available on this date. Please pick another date!",
      });
    }

    if (isSlotBlocked) {
      return res.status(400).json({
        success: false,
        error: "This specific time slot has been blocked by administrator. Please choose another slot!",
      });
    }

    // Check for duplicate booking
    let isAlreadyBooked = false;
    if (isMongoConnected) {
      const dbMatch = await LeadModel.findOne({
        type: "schedule",
        "data.date": date,
        "data.time": time,
      } as any);
      if (dbMatch) isAlreadyBooked = true;
    } else {
      isAlreadyBooked = leads.some(
        (lead) =>
          lead.type === "schedule" &&
          lead.data.date === date &&
          lead.data.time === time
      );
    }

    if (isAlreadyBooked) {
      return res.status(400).json({
        success: false,
        error: "This time slot is already booked. Please select another date or time.",
      });
    }

    const newLead: Lead = {
      id: "CALL-" + generateId(),
      type: "schedule",
      timestamp: new Date().toISOString(),
      data: { name, email, date, time, notes, phone, country, preferTime, contactPriority },
      status: "New",
    };

    if (isMongoConnected) {
      await new LeadModel(newLead).save();
    } else {
      leads.push(newLead);
    }
    console.log("[Lead Received] Schedule Call:", newLead);

    // Try sending email via Nodemailer
    const transporter = createTransporter();
    if (transporter) {
      const mailOptions = {
        from: `"Startups By Saqib Website" <${process.env.SMTP_USER}>`,
        to: "startupsbysaqib@gmail.com",
        subject: `📅 New Call Appointment Scheduled: ${name}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #111; max-width: 600px; border: 1px solid #eaeaea; border-radius: 8px;">
              <h2 style="border-bottom: 2px solid #111; padding-bottom: 10px; font-weight: normal;">Call Scheduled</h2>
              <p><strong>Consultation for:</strong> ${name}</p>
              <p><strong>Email Address:</strong> ${email}</p>
              <p><strong>Phone Number:</strong> ${phone} (Country / Code: ${country})</p>
              <p><strong>Preferred contact time:</strong> ${preferTime || "Not Specified"}</p>
              <p><strong>Contact method priority:</strong> ${contactPriority || "WhatsApp"}</p>
              <p><strong>Date Chosen:</strong> ${date}</p>
              <p><strong>Time Slot:</strong> ${time}</p>
              <p><strong>Additional Notes:</strong></p>
              <div style="background-color: #f5f5f5; padding: 15px; border-radius: 4px; border-left: 4px solid #111; font-style: italic;">
                ${notes || "No notes provided."}
              </div>
              <p style="font-size: 11px; color: #888; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
                Sent from startupsbysaqib.com scheduler.
              </p>
            </div>
          `,
        };
      console.log("📤 [SMTP] Dispatching call scheduling email asynchronously in background...");
      transporter.sendMail(mailOptions)
        .then((result) => {
          console.log("🟢 [SMTP Success] Call scheduled email sent! Message ID:", result.messageId);
        })
        .catch((smtpErr: any) => {
          console.error("🔴 [SMTP Error] Email failed to send in /api/schedule-call:", smtpErr);
          const passLen = (process.env.SMTP_PASS || "").trim().replace(/^["']|["']$/g, "").length;
          if (passLen !== 16) {
            console.warn(`⚠️ [SMTP Password Warning] Your Gmail App Password has only ${passLen} / 16 letters. Standard Google App Passwords are 16 characters.`);
          }
        });
    }

    res.json({
      success: true,
      message: "Call scheduled successfully!",
      leadId: newLead.id,
    });
  } catch (error: any) {
    console.error("Error in schedule-call API:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// API: Contact Us Form
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, error: "Missing required fields." });
    }

    const newLead: Lead = {
      id: "CONT-" + generateId(),
      type: "contact",
      timestamp: new Date().toISOString(),
      data: { name, email, subject, message },
      status: "New",
    };

    if (isMongoConnected) {
      await new LeadModel(newLead).save();
    } else {
      leads.push(newLead);
    }
    console.log("[Lead Received] Contact Message:", newLead);

    // Try sending email via Nodemailer
    const transporter = createTransporter();
    if (transporter) {
      const mailOptions = {
        from: `"Startups By Saqib Website" <${process.env.SMTP_USER}>`,
        to: "startupsbysaqib@gmail.com",
        subject: `✉️ Quick Contact: [${subject}] from ${name}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #111; max-width: 600px; border: 1px solid #eaeaea; border-radius: 8px;">
              <h2 style="border-bottom: 2px solid #111; padding-bottom: 10px; font-weight: normal;">Contact Message Received</h2>
              <p><strong>Sender Name:</strong> ${name}</p>\n            <p><strong>Email Address:</strong> ${email}</p>
              <p><strong>Inquiry Subject:</strong> ${subject}</p>
              <p><strong>Message Content:</strong></p>\n            <div style="background-color: #f5f5f5; padding: 15px; border-radius: 4px; border-left: 4px solid #111;">
                ${message.replace(/\n/g, "<br/>")}
              </div>
              <p style="font-size: 11px; color: #888; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
                Sent from startupsbysaqib.com contact form.
              </p>
            </div>
          `,
        };
      console.log("📤 [SMTP] Dispatching general contact email asynchronously in background...");
      transporter.sendMail(mailOptions)
        .then((result) => {
          console.log("🟢 [SMTP Success] Contact email sent successfully! Message ID:", result.messageId);
        })
        .catch((smtpErr: any) => {
          console.error("🔴 [SMTP Error] Email failed to send in /api/contact:", smtpErr);
          const passLen = (process.env.SMTP_PASS || "").trim().replace(/^["']|["']$/g, "").length;
          if (passLen !== 16) {
            console.warn(`⚠️ [SMTP Password Warning] Your Gmail App Password has only ${passLen} / 16 letters. Standard Google App Passwords are 16 characters.`);
          }
        });
    }

    res.json({
      success: true,
      message: "Message dispatched successfully!",
      leadId: newLead.id,
    });
  } catch (error: any) {
    console.error("Error in contact API:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Secure Admin login view
function getAdminLoginHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Saqib's Private Entry | Startups By Saqib</title>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #030303;
            background-image: radial-gradient(circle at center, #0B0B0B 0%, #030303 100%);
        }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
    </style>
</head>
<body class="min-h-screen text-neutral-100 flex items-center justify-center p-6">
    <div class="w-full max-w-md bg-neutral-950 border border-neutral-900 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        
        <div class="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neutral-950 via-neutral-800 to-neutral-950"></div>
        
        <div class="text-center space-y-6">
            <div class="flex flex-col items-center gap-2">
                <div class="w-12 h-12 bg-neutral-900 border border-neutral-850 rounded-2xl flex items-center justify-center text-red-500 shadow-inner mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <span class="font-mono text-[9px] tracking-[0.25em] text-neutral-550 uppercase">CREDENTIALS REQUIRED</span>
                <h3 class="text-2xl font-display font-light text-white tracking-wide">Saqib Admin Portal</h3>
                <p class="text-xs text-neutral-400 max-w-xs leading-relaxed">
                    Access restricted. Enter your administrative passcode to verify credentials and decrypt the client logs.
                </p>
            </div>

            <form id="loginForm" class="space-y-4 text-left">
                <div class="space-y-1.5">
                    <label class="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-medium">Administrative Passcode</label>
                    <input
                        type="password"
                        id="passcode"
                        placeholder="••••••••"
                        class="w-full bg-neutral-900 border border-neutral-850 rounded-xl px-4 py-3 text-white placeholder-neutral-700 text-sm text-center font-mono tracking-widest focus:outline-none focus:border-neutral-500 transition-colors"
                        required
                        autofocus
                    />
                </div>

                <div id="errorMsg" class="hidden text-red-400 text-xs text-center bg-red-950/20 py-2.5 px-3 border border-red-900/40 rounded-xl font-mono">
                </div>

                <button
                    type="submit"
                    class="w-full bg-white hover:bg-neutral-200 text-black py-3 text-xs font-mono font-bold uppercase tracking-widest transition-all rounded-xl shadow-lg hover:shadow-white/5 active:scale-[0.99]"
                >
                    DECRYPT SYSTEM
                </button>
            </form>

            <div class="pt-2 border-t border-neutral-900 flex justify-between items-center text-[10px] text-neutral-650 font-mono">
                <span>SYSTEM: CRYPTO_PASS</span>
                <span>STATUS: STABLE</span>
            </div>
        </div>
    </div>

    <script>
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const passcode = document.getElementById('passcode').value;
            const errorMsg = document.getElementById('errorMsg');
            errorMsg.classList.add('hidden');

            try {
                const res = await fetch('/admin/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ passcode })
                });
                const data = await res.json();
                if (data.success) {
                    window.location.reload();
                } else {
                    errorMsg.innerText = data.error || 'Access Denied!';
                    errorMsg.classList.remove('hidden');
                }
            } catch (err) {
                errorMsg.innerText = 'Network connection failed.';
                errorMsg.classList.remove('hidden');
            }
        });
    </script>
</body>
</html>`;
}

// Secure Admin dashboard view
function getAdminDashboardHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Saqib's Private Workspace | Startups By Saqib</title>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #030303;
        }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        ::-webkit-scrollbar {
            width: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #090909;
        }
        ::-webkit-scrollbar-thumb {
            background: #1f1f1f;
            border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #2D2D2D;
        }
    </style>
</head>
<body class="min-h-screen text-neutral-200 flex flex-col">

    <!-- Top Premium Navigation -->
    <header class="border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <div>
                    <span class="font-mono text-[9px] tracking-[0.2em] text-emerald-400 uppercase">● CONNECTED / ENCRYPTED WORKSPACE</span>
                    <h1 class="text-xl font-display font-light text-white tracking-wide">Saqib's Command Console</h1>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button
                    onclick="refreshAll()"
                    class="p-2.5 text-neutral-400 hover:text-white hover:bg-neutral-900 border border-neutral-900 rounded-xl transition-all"
                    title="Force refresh database logs"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="lucide lucide-refresh-cw" id="refresh-icon"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
                </button>
                <button
                    onclick="handleLogout()"
                    class="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2"
                >
                    Lock Console
                </button>
            </div>
        </div>
    </header>

    <!-- Main Workspace Area -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Left Side: Config & Blocked Dates -->
        <section class="lg:col-span-4 space-y-6">
            
            <!-- Calendar Blocking Block -->
            <div class="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl space-y-4 shadow-xl">
                <div class="flex items-center gap-2 text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                    <span class="font-mono text-[9px] tracking-widest uppercase">Calendar Restrictions</span>
                </div>
                <h2 class="text-lg font-display font-light text-white tracking-wide">Block Unavailable Dates</h2>
                <p class="text-xs text-neutral-400 leading-relaxed font-sans">
                    Pick dates when you are on leave, traveling, or fully booked. Client consultations will be blocked and visitors will see <strong>"Not Available"</strong> on these days.
                </p>

                <div class="flex gap-2 pt-2">
                    <input
                        type="date"
                        id="newBlockedDate"
                        class="bg-neutral-900 text-white border border-neutral-850 rounded-xl px-4 py-2.5 text-xs font-sans grow focus:outline-none focus:border-red-500 focus:ring-0"
                    />
                    <button
                        onclick="addBlockedDate()"
                        class="bg-red-650 hover:bg-red-500 text-white px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition-colors"
                    >
                        BLOCK
                    </button>
                </div>
            </div>

            <!-- Blocked Dates List -->
            <div class="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl space-y-4 shadow-xl">
                <div class="flex items-center justify-between">
                    <span class="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">Blocked Schedule Days</span>
                    <span id="blockedCount" class="text-xs font-mono bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-full text-neutral-400">0</span>
                </div>
                
                <div id="blockedDatesContainer" class="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    <div class="p-8 border border-dashed border-neutral-900 rounded-xl text-center">
                        <p class="text-xs text-neutral-500">All dates are currently fully available for bookings.</p>
                    </div>
                </div>
            </div>
            
            <!-- Quick System Stats -->
            <div class="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl shadow-xl space-y-3">
                <span class="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">Secure Database Controls</span>
                <div class="pt-2">
                    <button
                        id="btnClearLogs"
                        onclick="clearAllLeads()"
                        class="w-full bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 border border-red-900/30 px-4 py-3 text-xs font-mono font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        Clear All Leads Logs
                    </button>
                </div>
            </div>

        </section>

        <!-- Right Side: Inquiries Log -->
        <section class="lg:col-span-8 space-y-6 flex flex-col h-full">
            
            <!-- Filter & Search Panel -->
            <div class="bg-neutral-950 border border-neutral-900 p-6 rounded-2xl shadow-xl space-y-4">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 class="text-xl font-display font-light text-white tracking-wide">Client Inquiries & Briefs</h2>
                    
                    <!-- Type Toggles -->
                    <div class="flex flex-wrap gap-1.5" id="categoryGroup">
                        <button onclick="setFilter('all')" id="btn-all" class="px-3.5 py-1.5 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider rounded-full border border-white transition-all">
                            All Entries
                        </button>
                        <button onclick="setFilter('project')" id="btn-project" class="px-3.5 py-1.5 bg-neutral-900 text-neutral-400 text-[10px] font-mono uppercase tracking-wider rounded-full border border-neutral-850 hover:border-neutral-700 transition-all">
                            Proposals
                        </button>
                        <button onclick="setFilter('schedule')" id="btn-schedule" class="px-3.5 py-1.5 bg-neutral-900 text-neutral-400 text-[10px] font-mono uppercase tracking-wider rounded-full border border-neutral-850 hover:border-neutral-700 transition-all">
                            Calls
                        </button>
                        <button onclick="setFilter('contact')" id="btn-contact" class="px-3.5 py-1.5 bg-neutral-900 text-neutral-400 text-[10px] font-mono uppercase tracking-wider rounded-full border border-neutral-850 hover:border-neutral-700 transition-all">
                            Messages
                        </button>
                    </div>
                </div>

                <!-- Search Input -->
                <div class="relative">
                    <div class="absolute left-4 top-3.5 text-neutral-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    </div>
                    <input
                        type="text"
                        id="searchQuery"
                        placeholder="Search client names, email addresses, specific budgets, notes..."
                        oninput="applyFilters()"
                        class="w-full bg-neutral-900 border border-neutral-850 rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 focus:ring-0"
                    />
                </div>
            </div>

            <!-- Inquiries Container -->
            <div id="leadsList" class="space-y-4 overflow-y-auto max-h-[600px] pr-1">
                <div class="p-12 border border-dashed border-neutral-900 bg-neutral-950 rounded-2xl text-center space-y-2">
                    <div class="animate-pulse text-xs text-neutral-500">Accessing database & loading client inquiry logs...</div>
                </div>
            </div>

        </section>

    </main>

    <!-- Detailed Footer -->
    <footer class="mt-auto border-t border-neutral-900 bg-neutral-950 py-6 text-center text-xs text-neutral-500 font-mono">
        Startups By Saqib • Dedicated Executive Portal • MongoDB Encrypted Tunnel
    </footer>

    <!-- Frontend Interactive Controller -->
    <script>
        let allLeads = [];
        let activeFilter = 'all';

        async function fetchLeads() {
            try {
                const res = await fetch('/api/leads');
                const data = await res.json();
                if (data.success && Array.isArray(data.leads)) {
                    allLeads = data.leads;
                }
            } catch (err) {
                console.error(err);
            }
        }

        async function fetchBlockedDates() {
            try {
                const res = await fetch('/api/unavailable-dates');
                const data = await res.json();
                if (data.success && Array.isArray(data.dates)) {
                    renderBlockedDates(data.dates);
                }
            } catch (err) {
                console.error(err);
            }
        }

        async function addBlockedDate() {
            const input = document.getElementById('newBlockedDate');
            const date = input.value;
            if (!date) return;
            try {
                const res = await fetch('/api/unavailable-dates', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ date })
                });
                const data = await res.json();
                if (data.success) {
                    input.value = '';
                    fetchBlockedDates();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
            }
        }

        async function removeBlockedDate(date) {
            if (!confirm('Allow client bookings on ' + date + ' again?')) return;
            try {
                const res = await fetch('/api/unavailable-dates', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ date })
                });
                const data = await res.json();
                if (data.success) {
                    fetchBlockedDates();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
            }
        }

        async function clearAllLeads() {
            if (!confirm('CRITICAL WARN: Are you sure you want to completely clear the client log database? This action is permanent!')) return;
            try {
                const res = await fetch('/api/leads/clear', { method: 'POST' });
                const data = await res.json();
                if (data.success) {
                    allLeads = [];
                    renderLeads();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
            }
        }

        function renderBlockedDates(dates) {
            dates.sort();
            document.getElementById('blockedCount').innerText = dates.length;
            const container = document.getElementById('blockedDatesContainer');
            if (dates.length === 0) {
                container.innerHTML = \`<div class="p-8 border border-dashed border-neutral-900 rounded-xl text-center">
                    <p class="text-xs text-neutral-550">All dates are currently fully available for bookings.</p>
                </div>\`;
                return;
            }

            container.innerHTML = dates.map(d => {
                const parsed = new Date(d + 'T00:00:00');
                const formatted = parsed.toLocaleDateString('en-US', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                return \`<div class="flex items-center justify-between p-3.5 bg-neutral-900/40 border border-neutral-850 rounded-xl hover:border-neutral-750 transition-all">
                    <div class="flex items-center gap-2.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        <div class="flex flex-col">
                            <span class="text-xs text-white font-medium font-sans">\${formatted}</span>
                            <span class="text-[9px] font-mono text-neutral-500">\${d}</span>
                        </div>
                    </div>
                    <button onclick="removeBlockedDate('\${d}')" class="text-[10px] text-red-400 hover:text-red-300 font-mono hover:bg-red-500/10 px-2.5 py-1 rounded-lg transition-colors">
                        Allow
                    </button>
                </div>\`;
            }).join('');
        }

        function setFilter(type) {
            activeFilter = type;
            const buttons = ['all', 'project', 'schedule', 'contact'];
            buttons.forEach(b => {
                const el = document.getElementById('btn-' + b);
                if (b === type) {
                    el.className = "px-3.5 py-1.5 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider rounded-full border border-white transition-all";
                } else {
                    el.className = "px-3.5 py-1.5 bg-neutral-900 text-neutral-400 text-[10px] font-mono uppercase tracking-wider rounded-full border border-neutral-850 hover:border-neutral-700 transition-all";
                }
            });
            applyFilters();
        }

        function applyFilters() {
            const query = document.getElementById('searchQuery').value.toLowerCase().trim();
            const leadsList = document.getElementById('leadsList');

            const filtered = allLeads.filter(lead => {
                const matchesFilter = activeFilter === 'all' || lead.type === activeFilter;
                const matchesQuery = !query || JSON.stringify(lead.data).toLowerCase().includes(query) || lead.id.toLowerCase().includes(query);
                return matchesFilter && matchesQuery;
            });

            if (filtered.length === 0) {
                leadsList.innerHTML = \`<div class="p-12 border border-dashed border-neutral-900 bg-neutral-950 rounded-2xl text-center space-y-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-neutral-600 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" /></svg>
                    <p class="text-xs text-neutral-400">No inquiry match found for this selection.</p>
                </div>\`;
                return;
            }

            renderFilteredLeads(filtered);
        }

        function renderFilteredLeads(list) {
            const leadsList = document.getElementById('leadsList');
            leadsList.innerHTML = list.map(lead => {
                const date = new Date(lead.timestamp);
                const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                let badgeClass = '';
                if (lead.type === 'project') badgeClass = 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
                else if (lead.type === 'schedule') badgeClass = 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
                else badgeClass = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';

                let fieldsHtml = '';
                if (lead.type === 'project') {
                    fieldsHtml = \`
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Client:</strong> \${lead.data.firstName} \${lead.data.lastName}</p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Email:</strong> <a href="mailto:\${lead.data.email}" class="text-white hover:underline">\${lead.data.email}</a></p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Phone:</strong> \${lead.data.phone || 'N/A'} (\${lead.data.country || 'N/A'})</p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Service Scope:</strong> <span class="text-amber-300 font-medium">\${lead.data.category}</span></p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Est Budget:</strong> \${lead.data.budget || 'N/A'}</p>
                        \${lead.data.preferTime ? \`<p class="mb-1"><strong class="text-neutral-450 font-mono">Contact preferences:</strong> \${lead.data.preferTime}</p>\` : ''}
                        \${lead.data.contactPriority ? \`<p class="mb-1"><strong class="text-neutral-450 font-mono">Prefer channel:</strong> \${lead.data.contactPriority}</p>\` : ''}
                        \${lead.data.requirements ? \`<div class="mt-3 p-3 bg-neutral-950 border border-neutral-900 rounded-xl text-neutral-300 text-[11px] leading-relaxed italic border-l-2 border-l-amber-500/45">"\${lead.data.requirements}"</div>\` : ''}
                    \`;
                } else if (lead.type === 'schedule') {
                    fieldsHtml = \`
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Person:</strong> \${lead.data.name}</p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Email:</strong> <a href="mailto:\${lead.data.email}" class="text-white hover:underline">\${lead.data.email}</a></p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Phone:</strong> \${lead.data.phone || 'N/A'} (\${lead.data.country || 'N/A'})</p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Scheduled Date:</strong> <span class="text-blue-300 font-bold">\${lead.data.date || 'N/A'}</span></p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Selected Slot:</strong> <span class="text-blue-300">\${lead.data.time || 'N/A'}</span></p>
                        \${lead.data.preferTime ? \`<p class="mb-1"><strong class="text-neutral-450 font-mono">Session timeframe:</strong> \${lead.data.preferTime}</p>\` : ''}
                        \${lead.data.contactPriority ? \`<p class="mb-1"><strong class="text-neutral-450 font-mono">Prefer Channel:</strong> \${lead.data.contactPriority}</p>\` : ''}
                        \${lead.data.notes ? \`<div class="mt-3 p-3 bg-neutral-950 border border-neutral-900 rounded-xl text-neutral-300 text-[11px] leading-relaxed italic border-l-2 border-l-blue-500/45">"\${lead.data.notes}"</div>\` : ''}
                    \`;
                } else if (lead.type === 'contact') {
                    fieldsHtml = \`
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Contact Name:</strong> \${lead.data.name}</p>
                        <p class="mb-1"><strong class="text-neutral-450 font-mono">Email:</strong> <a href="mailto:\${lead.data.email}" class="text-white hover:underline">\${lead.data.email}</a></p>
                        <p class="mb-2"><strong class="text-neutral-450 font-mono">Subject Title:</strong> <span class="text-emerald-300 font-medium">\s{lead.data.subject}</span></p>
                        <strong class="text-neutral-450 font-mono text-[11px] block mt-2">Message Body:</strong>
                        <div class="mt-1 p-3 bg-neutral-950 border border-neutral-900 rounded-xl text-neutral-300 text-[11px] whitespace-pre-wrap leading-relaxed">
                            \${lead.data.message}
                        </div>
                    \`;
                }

                return \`
                <div class="p-5 bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-2xl space-y-3.5 transition-all shadow-md hover:shadow-neutral-950/20">
                    <div class="flex items-center justify-between border-b border-neutral-900 pb-2.5">
                        <span class="font-mono text-[9px] text-neutral-500 tracking-wider">ID: \${lead.id}</span>
                        <div class="flex items-center gap-2">
                            <span class="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full \${badgeClass}">\${lead.type}</span>
                            <span class="text-[10px] text-neutral-400 font-mono">\${dateStr}</span>
                        </div>
                    </div>
                    <div class="space-y-1 text-xs leading-relaxed">
                        \${fieldsHtml}
                    </div>
                </div>\`;
            }).join('');
        }

        async function handleLogout() {
            try {
                await fetch('/admin/logout', { method: 'POST' });
                window.location.reload();
            } catch (err) {
                console.error(err);
            }
        }

        async function refreshAll() {
            const btn = document.getElementById('refresh-icon');
            btn.classList.add('animate-spin');
            await fetchLeads();
            await fetchBlockedDates();
            applyFilters();
            setTimeout(() => {
                btn.classList.remove('animate-spin');
            }, 800);
        }

        // Initialize Console Workspace
        window.addEventListener('load', async () => {
            await fetchLeads();
            await fetchBlockedDates();
            applyFilters();
        });
    </script>
</body>
</html>`;
}

// Setup server integration
async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Startups By Saqib Boilerplate] Server booting on http://0.0.0.0:${PORT}`);
  });
}

startServer();
