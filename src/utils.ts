// Utility helpers for Startups By Saqib Website

// Build WhatsApp text for projects
export function formatWhatsAppProject(data: {
  firstName: string;
  lastName: string;
  email: string;
  category: string;
  budget: string;
  requirements: string;
  phone?: string;
  country?: string;
  preferTime?: string;
  contactPriority?: string;
}): string {
  return `🌟 *NEW PROJECT PROPOSAL* 🌟
--------------------------------------
👤 Client Name: ${data.firstName} ${data.lastName}
✉️ Email: ${data.email}
📞 Phone: ${data.phone || "N/A"} (${data.country || "N/A"})
💼 Service(s):  ${data.category}
💰 Budget: ${data.budget}
🕒 Best Contact Time: ${data.preferTime || "N/A"}
🌟 Contact Method: ${data.contactPriority || "N/A"}
📝 Requirements:*
${data.requirements || "No additional requirements specified."}

Sent via startupsbysaqib.com lead portal`;
}

// Build WhatsApp text for scheduled calls
export function formatWhatsAppSchedule(data: {
  name: string;
  email: string;
  date: string;
  time: string;
  notes: string;
  phone?: string;
  country?: string;
  preferTime?: string;
  contactPriority?: string;
}): string {
  return `📅 *CALL APPOINTMENT SCHEDULED* 📅
--------------------------------------
👤 Client Name: ${data.name}
✉️ Email: ${data.email}
📞 Phone: ${data.phone || "N/A"} (${data.country || "N/A"})
📆 Date: ${data.date}
⏰ Time: ${data.time}
🕒 Best Contact Time: ${data.preferTime || "N/A"}
🌟 Contact Method: ${data.contactPriority || "N/A"}
📝 Notes:
${data.notes || "No extra notes."}

Sent via startupsbysaqib.com scheduler`;
}

// Build WhatsApp text for quick contact
export function formatWhatsAppContact(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  return `✉️ *QUICK CONTACT MESSAGE* ✉️
--------------------------------------
👤 Sender Name: ${data.name}
✉️ Email: ${data.email}
🏷️ Subject: ${data.subject}
💬 Message:
${data.message}

Sent via startupsbysaqib.com contact form`;
}

export function triggerWhatsAppRedirect(message: string) {
  const phoneNumber = "923390003337"; // apna WhatsApp number

  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(url, "_blank");
}