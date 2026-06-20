import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
<<<<<<< HEAD
import { X, Calendar as CalendarIcon, Clock, Send, MessageSquare, DollarSign, CheckCircle2, Loader2, Sparkles, AlertTriangle, Mail, Copy, Check } from "lucide-react";
=======
import { X, Calendar as CalendarIcon, Clock, Send, MessageSquare, DollarSign, CheckCircle2, Loader2, Sparkles, AlertTriangle, Mail } from "lucide-react";
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
import confetti from "canvas-confetti";
import { formatWhatsAppProject, formatWhatsAppSchedule, triggerWhatsAppRedirect } from "@/src/utils";

interface StartProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
  onSuccess: () => void;
}

export function StartProjectModal({ isOpen, onClose, presetService = "", onSuccess }: StartProjectModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [requirements, setRequirements] = useState("");
  const [phone, setPhone] = useState("");
  const [preferTime, setPreferTime] = useState("");

  const countries = [
    { code: "PK", name: "Pakistan", flag: "🇵🇰", dialCode: "+92" },
    { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
    { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", dialCode: "+971" },
    { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", dialCode: "+966" },
    { code: "CA", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
    { code: "DE", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
    { code: "AU", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
    { code: "GLOBAL", name: "Other", flag: "🌎", dialCode: "" },
  ];
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  const AVAILABLE_SERVICES = [
    "Product Shoot",
    "Podcast Production",
    "Video Production",
    "Video Editing",
    "Web Development",
    "Shopify Store Development",
<<<<<<< HEAD
    "3D Animation",
    "Ads & Marketing"
=======
    "3D Product Shoot"
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
  ];
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [generatedMailtoUrl, setGeneratedMailtoUrl] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showFlash, setShowFlash] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyProjectEmail = () => {
    const finalCategory = selectedServices.join(", ");
    const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;
    const emailSubject = `Startups By Saqib - Project Proposal: ${finalCategory}`;
    const emailBody = `Hi Saqib,\n\nI would like to start a project with you:\n\nClient Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${formattedPhone} (${selectedCountry.name})\nBest reach time: ${preferTime || "Not Specified"}\nCategories Chosen: ${finalCategory}\nEstimated Budget: ${budget}\n\nRequirements:\n${requirements || "No additional requirements specified."}`;
    
    const fullCopypasta = `Recipient: Startupsbysaqib@gmail.com\nSubject: ${emailSubject}\n\n${emailBody}`;
    navigator.clipboard.writeText(fullCopypasta)
      .then(() => {
        setCopied(true);
         setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Copy failed", err);
      });
  };

  // Reset states when pre-set service updates
  React.useEffect(() => {
    if (isOpen) {
      if (presetService && AVAILABLE_SERVICES.includes(presetService)) {
        setSelectedServices([presetService]);
      } else {
        setSelectedServices([]);
      }
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setBudget("");
      setRequirements("");
      setPreferTime("");
      setSuccess(false);
    }
  }, [isOpen, presetService]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!firstName.trim()) newErrors.firstName = "First name is required.";
    if (!lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Valid email is required.";
    if (selectedServices.length === 0) newErrors.category = "Please select at least one service.";
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else {
      const cleanPhone = phone.replace(/[^0-9]/g, "");
      if (cleanPhone.length < 7 || cleanPhone.length > 15) {
        newErrors.phone = "Please enter a valid phone number (7 to 15 digits).";
      }
    }
    if (!budget.trim()) newErrors.budget = "Please enter your estimated budget.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    const finalCategory = selectedServices.join(", ");
    const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;

    try {
      const response = await fetch("/api/start-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          firstName, 
          lastName, 
          email, 
          category: finalCategory, 
          budget, 
          requirements,
          phone: formattedPhone,
          country: selectedCountry.name,
          preferTime,
          contactPriority: "Reserved"
        }),
      });

      const resData = await response.json();

      if (!resData.success) {
        setErrors({
          submitError: resData.error || "System was unable to register your project blueprint."
        });
        setLoading(false);
        return;
      }

      setSuccess(true);
      setShowFlash(true);
      onSuccess();

<<<<<<< HEAD
=======
      // Open email backup window
      const emailSubject = `Startups By Saqib - Project Proposal: ${finalCategory}`;
      const emailBody = `Hi Saqib,\n\nI would like to start a project with you:\n\nClient Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${formattedPhone} (${selectedCountry.name})\nBest reach time: ${preferTime || "Not Specified"}\nCategories Chosen: ${finalCategory}\nEstimated Budget: ${budget}\n\nRequirements:\n${requirements || "No additional requirements specified."}\n\nSent via startupsbysaqib.com direct mailto link`;
      const mailtoUrl = `mailto:Startupsbysaqib@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      setGeneratedMailtoUrl(mailtoUrl);
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        console.warn("Auto-mailto redirect blocked by browser sandbox:", err);
      }

>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
    } catch (err) {
      console.error(err);
      setErrors({
        submitError: "System communication challenge sending project details to the server."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppTrigger = () => {
    if (!validateForm()) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setShowFlash(true);
      onSuccess();
      const finalCategory = selectedServices.join(", ");
      const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;
      const msg = formatWhatsAppProject({ 
        firstName, 
        lastName, 
        email, 
        category: finalCategory, 
        budget, 
        requirements,
        phone: formattedPhone,
        country: selectedCountry.name,
        preferTime,
        contactPriority: "WhatsApp"
      });
      triggerWhatsAppRedirect(msg);
    }, 500);
  };

  return (
    <>
      {showFlash && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.05, 0.85, 0.15, 1] }}
          onAnimationComplete={() => setShowFlash(false)}
          className="fixed inset-0 bg-white z-[999999] pointer-events-none"
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <div id="project-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.45 }}
              className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col"
            >
              {/* Header branding band */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neutral-800 via-white to-neutral-800" />

              {/* Close Button */}
              <button
                id="close-project-modal"
                onClick={onClose}
                className="absolute top-3 right-3 text-neutral-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-neutral-800 z-50"
              >
                <X className="w-4 h-4" />
              </button>

              {!success ? (
                <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 overflow-y-auto max-h-[88vh] scrollbar-thin scrollbar-thumb-neutral-800">
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Sparkles className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Start Project</span>
                    </div>
                    <h3 className="font-serif text-2xl font-light text-white tracking-wide">
                      Initiate Your Vision
                    </h3>
                    <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                      Set your coordinates. Premium customized blueprint mapping designed to execute instantly with zero frictional lag.
                    </p>
                  </div>

                  {errors.submitError && (
                    <div id="project-error-panel" className="bg-red-950/45 border border-red-900/60 p-3 rounded-none text-red-400 text-[11px] flex items-center gap-2 leading-relaxed font-sans font-medium animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping flex-shrink-0" />
                      <span>{errors.submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* First Name */}
                    <div className="space-y-1">
                      <label id="lbl-first-name" className="block text-[10px] uppercase tracking-wider text-neutral-400">First Name *</label>
                      <input
                        id="input-first-name"
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                        placeholder="e.g. Saqib"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                      {errors.firstName && <p className="text-red-400 text-[10px] mt-0.5">{errors.firstName}</p>}
                    </div>

                    {/* Last Name */}
                    <div className="space-y-1">
                      <label id="lbl-last-name" className="block text-[10px] uppercase tracking-wider text-neutral-400">Last Name *</label>
                      <input
                        id="input-last-name"
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                        placeholder="e.g. Sheikh"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                      {errors.lastName && <p className="text-red-405 text-[10px] mt-0.5">{errors.lastName}</p>}
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1">
                    <label id="lbl-email" className="block text-[10px] uppercase tracking-wider text-neutral-400">Email Address *</label>
                    <input
                      id="input-email"
                      type="email"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                      placeholder="e.g. client@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-0.5">{errors.email}</p>}
                  </div>

                  {/* Contact Number & Country Selection (Unified Grid Layout) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Country Code Selector */}
                    <div className="space-y-1 sm:col-span-1">
                      <label id="lbl-project-country" className="block text-[10px] uppercase tracking-wider text-neutral-400">Country *</label>
                      <select
                        id="select-project-country"
                        value={selectedCountry.code}
                        onChange={(e) => {
                          const found = countries.find((c) => c.code === e.target.value);
                          if (found) setSelectedCountry(found);
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-2 py-1.5 text-white focus:outline-none focus:border-neutral-500 transition-colors text-xs appearance-none cursor-pointer h-[34px] flex items-center font-mono"
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.code} className="bg-neutral-950 text-white">
                            {c.flag} {c.name} ({c.dialCode || "Intl"})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Phone Number input */}
                    <div className="space-y-1 sm:col-span-2">
                      <label id="lbl-project-phone" className="block text-[10px] uppercase tracking-wider text-neutral-400">Contact Number *</label>
                      <div className="flex gap-1.5 h-[34px]">
                        <span className="bg-neutral-950 border border-neutral-800 px-2.5 rounded-sm text-xs text-neutral-450 font-mono flex items-center justify-center select-none">
                          {selectedCountry.dialCode || "Intl"}
                        </span>
                        <input
                          id="input-project-phone"
                          type="tel"
                          className="flex-1 bg-neutral-950 border border-neutral-800 rounded-sm px-3 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                          placeholder="e.g. 3390003337"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      {errors.phone && <p className="text-red-400 text-[10px] mt-0.5">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Service Selection (Modern Tag/Chip Multi-Select Interface) */}
                  <div className="space-y-1 relative">
                    <label id="lbl-services" className="block text-[10px] uppercase tracking-wider text-neutral-400">Select Services (Multiple Allowed) *</label>
                    <div
                      id="services-multiselect-trigger"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full min-h-[38px] bg-neutral-950 border border-neutral-800 rounded-sm p-1.5 flex flex-wrap gap-1.5 items-center cursor-pointer hover:border-neutral-600 transition-colors"
                    >
                      {selectedServices.length === 0 ? (
                        <span className="text-xs text-neutral-600 pl-1.5 select-none">Choose Service Categories...</span>
                      ) : (
                        selectedServices.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1 bg-white text-black font-semibold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-sm select-none"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedServices(selectedServices.filter((s) => s !== service));
                            }}
                          >
                            {service}
                            <button
                              type="button"
                              className="hover:scale-110 active:scale-95 p-0.5 ml-1 inline-flex items-center"
                            >
                              <X className="w-2.5 h-2.5 text-black stroke-[3]" />
                            </button>
                          </span>
                        ))
                      )}
                      <div className="ml-auto pr-1">
                        <span className="text-[10px] text-neutral-550 font-mono">
                          {isDropdownOpen ? "▲" : "▼"}
                        </span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          id="multiselect-dropdown"
                          className="absolute left-0 right-0 mt-1 bg-neutral-950 border border-neutral-800 rounded p-2 z-50 max-h-[180px] overflow-y-auto space-y-1 shadow-2xl"
                        >
                          {AVAILABLE_SERVICES.map((service) => {
                            const isSelected = selectedServices.includes(service);
                            return (
                              <button
                                key={service}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isSelected) {
                                    setSelectedServices(selectedServices.filter((s) => s !== service));
                                  } else {
                                    setSelectedServices([...selectedServices, service]);
                                  }
                                }}
                                className={`w-full text-left px-3 py-1.5 rounded-sm text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                                  isSelected
                                    ? "bg-white text-black font-bold"
                                    : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                                }`}
                              >
                                <span>{service}</span>
                                {isSelected && <span className="text-black font-extrabold text-[10px]">✓</span>}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {errors.category && <p className="text-red-400 text-[10px] mt-0.5">{errors.category}</p>}
                  </div>

                  {/* Estimated Budget Custom Input Field */}
                  <div className="space-y-1">
                    <label id="lbl-project-budget" className="block text-[10px] uppercase tracking-wider text-neutral-400">Estimated Budget (PKR) *</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-neutral-550 text-xs font-mono">PKR</span>
                      <input
                        id="input-project-budget"
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-sm pl-12 pr-3 py-2 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs font-mono"
                        placeholder="Enter your estimated budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      />
                    </div>
                    {errors.budget && <p className="text-red-400 text-[10px] mt-0.5">{errors.budget}</p>}
                  </div>

                  {/* Preferred Contact / Best Time to Reach Option field */}
                  <div className="space-y-1">
                    <label id="lbl-project-prefer-time" className="block text-[10px] uppercase tracking-wider text-neutral-400">Best Time to Reach (Optional)</label>
                    <input
                      id="input-project-prefer-time"
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-2 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                      placeholder="What's the best time to reach you?"
                      value={preferTime}
                      onChange={(e) => setPreferTime(e.target.value)}
                    />
                  </div>

                  {/* Additional Requirements */}
                  <div className="space-y-1">
                    <label id="lbl-reqs" className="block text-[10px] uppercase tracking-wider text-neutral-400">Requirements / Context (Optional)</label>
                    <textarea
                      id="textarea-reqs"
                      rows={2}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs resize-none"
                      placeholder="Tell us about your brand direction, guidelines..."
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                    />
                  </div>

<<<<<<< HEAD
                  {/* Unified Reserve Button */}
                  <div className="pt-4">
=======
                  {/* Submission Priority Options (WhatsApp Reordered as Primary & Visually Highlighted, Email as Sleek Secondary) */}
                  <div className="pt-2.5 flex flex-col sm:flex-row gap-2.5">
                    {/* WhatsApp (First & Primary, Visually Highlighted) */}
                    <button
                      id="btn-whatsapp-project"
                      type="button"
                      disabled={loading}
                      onClick={handleWhatsAppTrigger}
                      className="flex-[4] bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-900/20 text-white font-bold rounded px-4 py-3 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all border border-emerald-500 hover:border-emerald-400 relative overflow-hidden group select-none"
                    >
                     
                      <MessageSquare className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
                      <span>Submit on WhatsApp</span>
                    </button>

                    {/* Email (Second Option) */}
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
                    <button
                      id="btn-submit-project"
                      type="submit"
                      disabled={loading}
                      className="w-full bg-white hover:bg-[#D9D9D9] text-black font-bold py-3.5 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Sparkles className="w-4 h-4 text-black animate-pulse" />}
                      <span>Reserve</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Stage (Without particle confetti, clean and luxurious) */
                <div className="p-6 text-center space-y-4 overflow-y-auto max-h-[88vh]">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white mb-1">
                    <CheckCircle2 className="w-6 h-6 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-light text-white tracking-wide">
                      Reservation Secured
                    </h3>
                    <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="text-white font-medium">{firstName}</span>. Your choices are formulated and successfully locked inside Saqib's executive database!
                    </p>
                  </div>

<<<<<<< HEAD
                  <div className="pt-4">
=======
                  <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-none space-y-2 max-w-sm mx-auto">
                    <p className="text-[9px] uppercase tracking-wider text-neutral-500 font-mono">
                      High Conversion Connection
                    </p>
                    <p className="text-[11px] text-neutral-400 leading-relaxed">
                      Want instant premium priority? Tap below to open our priority WhatsApp connection to CEO Saqib.
                    </p>
                    <button
                      id="btn-success-whatsapp-project"
                      onClick={() => {
                        const finalCategory = selectedServices.join(", ");
                        const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;
                        const msg = formatWhatsAppProject({ 
                          firstName, 
                          lastName, 
                          email, 
                          category: finalCategory, 
                          budget, 
                          requirements,
                          phone: formattedPhone,
                          country: selectedCountry.name,
                          preferTime,
                          contactPriority: "WhatsApp"
                        });
                        triggerWhatsAppRedirect(msg);
                      }}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-none py-2 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Connect via WhatsApp
                    </button>
                    {generatedMailtoUrl && (
                      <a
                        id="btn-success-project-email-backup"
                        href={generatedMailtoUrl}
                        className="w-full bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-800 rounded-none py-2 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors mt-2 font-semibold animate-pulse"
                      >
                        <Mail className="w-3.5 h-3.5 text-neutral-450" />
                        Draft Email (Backup Option)
                      </a>
                    )}
                  </div>

                  <div className="pt-2">
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
                    <button
                      id="btn-close-project-success"
                      onClick={onClose}
                      className="bg-white hover:bg-[#D9D9D9] text-black w-full font-bold text-xs uppercase tracking-widest py-3 px-8 transition-colors cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Schedule Call Modal                             */
/* -------------------------------------------------------------------------- */

interface ScheduleCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ScheduleCallModal({ isOpen, onClose, onSuccess }: ScheduleCallModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [preferTime, setPreferTime] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [generatedMailtoUrl, setGeneratedMailtoUrl] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [bookedSlots, setBookedSlots] = useState<{ date: string; time: string }[]>([]);
  const [unavailableDates, setUnavailableDates] = useState<string[]>([]);
  const [showFlash, setShowFlash] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyScheduleEmail = () => {
    const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;
    const emailSubject = `Startups By Saqib - Booking Briefing: ${date} at ${time}`;
    const emailBody = `Hi Saqib,\n\nI want to book a brief consultation call:\n\nClient Name: ${name}\nEmail: ${email}\nPhone Number: ${formattedPhone} (${selectedCountry.name})\nBest time to reach me: ${preferTime || "Not Specified"}\nPreferred Date: ${date}\nTime Slot: ${time}\n\nDiscussion Notes:\n${notes || "No extra discussion notes provided."}`;
    
    const fullCopypasta = `Recipient: Startupsbysaqib@gmail.com\nSubject: ${emailSubject}\n\n${emailBody}`;
    navigator.clipboard.writeText(fullCopypasta)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Copy failed", err);
      });
  };

  // Country logic
  const countries = [
    { code: "PK", name: "Pakistan", flag: "🇵🇰", dialCode: "+92" },
    { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
    { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", dialCode: "+971" },
    { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", dialCode: "+966" },
    { code: "CA", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
    { code: "DE", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
    { code: "AU", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
    { code: "GLOBAL", name: "Other", flag: "🌎", dialCode: "" },
  ];
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  // Calendar toggle and layout helper state
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());

  // Available sessions divided as exact 1-hour slots
  const afternoonSlots = [
    "1:00 PM – 2:00 PM",
    "2:00 PM – 3:00 PM",
  ];
  
  const nightSlots = [
    "9:00 PM – 10:00 PM",
    "10:00 PM – 11:00 PM",
    "11:00 PM – 12:00 AM",
    "12:00 AM – 1:00 AM",
    "1:00 AM – 2:00 AM",
  ];

  const fetchBookings = async () => {
    try {
      const response = await fetch("/api/bookings");
      const data = await response.json();
      if (data.success && Array.isArray(data.bookings)) {
        setBookedSlots(data.bookings);
      }
    } catch (err) {
      console.error("Failed to load booked slots: ", err);
    }
  };

  const fetchUnavailableDates = async () => {
    try {
      const response = await fetch("/api/unavailable-dates");
      const data = await response.json();
      if (data.success && Array.isArray(data.dates)) {
        setUnavailableDates(data.dates);
      }
    } catch (err) {
      console.error("Failed to load unavailable dates: ", err);
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      fetchBookings();
      fetchUnavailableDates();
      setName("");
      setEmail("");
      setPhone("");
      setDate("");
      setTime("");
      setNotes("");
      setPreferTime("");
      setSuccess(false);
      setShowFlash(false);
    }
  }, [isOpen]);

  const isSlotBooked = (slotTime: string) => {
    if (!date) return false;
    return bookedSlots.some(
      (slot) => slot.date === date && slot.time === slotTime
    );
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Full name is required.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Valid email is required.";
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else {
      const cleanPhone = phone.replace(/[^0-9]/g, "");
      if (cleanPhone.length < 7 || cleanPhone.length > 15) {
        newErrors.phone = "Please enter a valid phone number (7 to 15 digits).";
      }
    }
    if (!date) {
      newErrors.date = "Please pick a preferred date from the calendar.";
    } else if (unavailableDates.includes(date)) {
      newErrors.booking = "Saqib is not available on this date. Please pick another date!";
    }
    if (!time) newErrors.time = "Please pick a convenient time slot.";

    if (date && time && isSlotBooked(time)) {
      newErrors.booking = "This time slot is already booked. Please select another date or time.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = async (submissionType: "email" | "whatsapp") => {
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;

    try {
      const response = await fetch("/api/schedule-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, 
          email, 
          date, 
          time, 
          notes,
          phone: formattedPhone,
          country: selectedCountry.name,
          preferTime,
          contactPriority: submissionType === "whatsapp" ? "WhatsApp" : "Email"
        }),
      });

      const resData = await response.json();

      if (!resData.success) {
        setErrors({
          booking: resData.error || "This time slot is already booked. Please select another date or time."
        });
        setLoading(false);
        fetchBookings();
        return;
      }

      setSuccess(true);
      setShowFlash(true);
      onSuccess();

      fetchBookings();

      const emailSubject = `Startups By Saqib - Booking Briefing: ${date} at ${time}`;
      const emailBody = `Hi Saqib,\n\nI want to book a brief consultation call:\n\nClient Name: ${name}\nEmail: ${email}\nPhone Number: ${formattedPhone} (${selectedCountry.name})\nBest time to reach me: ${preferTime || "Not Specified"}\nPreferred Date: ${date}\nTime Slot: ${time}\n\nDiscussion Notes:\n${notes || "No extra discussion notes provided."}\n\nSent via startupsbysaqib.com direct mailto link`;
      const mailtoUrl = `mailto:Startupsbysaqib@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      setGeneratedMailtoUrl(mailtoUrl);

      if (submissionType === "email") {
        try {
          window.location.href = mailtoUrl;
        } catch (err) {
          console.warn("Auto-mailto redirect blocked by browser sandbox:", err);
        }
      } else {
        const msg = formatWhatsAppSchedule({ 
          name, 
          email, 
          date, 
          time, 
          notes,
          phone: formattedPhone,
          country: selectedCountry.name,
          preferTime,
          contactPriority: "WhatsApp"
        });
        triggerWhatsAppRedirect(msg);
      }
    } catch (err) {
      console.error(err);
      setErrors({
        booking: "System communication challenge checking slot availability on the server."
      });
    } finally {
      setLoading(false);
    }
  };

  // Modern Calendar Picker helpers
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const years = Array.from({ length: 8 }, (_, i) => new Date().getFullYear() + i);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const numDays = getDaysInMonth(currentYear, currentMonth);
  const startDay = getFirstDayOfMonth(currentYear, currentMonth);

  const cells = [];
  for (let i = 0; i < startDay; i++) {
    cells.push(<div key={`empty-${i}`} className="h-8" />);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let day = 1; day <= numDays; day++) {
    const cellDate = new Date(currentYear, currentMonth, day);
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isSelected = date === dateStr;
    const isPast = cellDate < today;
    const isBlocked = unavailableDates.includes(dateStr);
    const isDisabled = isPast || isBlocked;

    cells.push(
      <button
        key={`day-${day}`}
        type="button"
        disabled={isDisabled}
        onClick={() => {
          setDate(dateStr);
          setTime(""); // reset slot selection
          setIsCalendarOpen(false);
        }}
        title={isBlocked ? "Saqib is not available on this date" : undefined}
        className={`h-8 w-8 rounded-full text-[11px] font-mono flex flex-col items-center justify-center mx-auto transition-all relative ${
          isDisabled 
            ? isBlocked
              ? "text-red-500/70 cursor-not-allowed opacity-50 bg-red-950/20 border border-red-900/30 line-through font-light"
              : "text-neutral-750 cursor-not-allowed line-through opacity-30"
            : isSelected
            ? "bg-white text-black font-extrabold shadow-md"
            : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
        }`}
      >
        <span>{day}</span>
        {isBlocked && !isPast && (
          <span className="absolute bottom-1 w-1/12 h-1 bg-red-500 rounded-full" />
        )}
      </button>
    );
  }

  return (
    <>
      {showFlash && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.05, 0.85, 0.15, 1] }}
          onAnimationComplete={() => setShowFlash(false)}
          className="fixed inset-0 bg-white z-[999999] pointer-events-none"
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <div id="schedule-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.45 }}
            className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl z-10 animate-fade-in max-h-[92vh] flex flex-col"
          >
            {/* Header branding band */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neutral-800 via-white to-neutral-800" />

            {/* Close Button */}
            <button
              id="close-schedule-modal"
              onClick={onClose}
              className="absolute top-3 right-3 text-neutral-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-neutral-800 z-50"
            >
              <X className="w-4 h-4" />
            </button>

            {!success ? (
              <form 
                onSubmit={(e) => { e.preventDefault(); handleBookingSubmit("email"); }} 
                className="p-4 sm:p-6 space-y-3.5 overflow-y-auto max-h-[88vh] scrollbar-thin scrollbar-thumb-neutral-800"
              >
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Consultation</span>
                  </div>
                  <h3 className="font-serif text-2xl font-light text-white tracking-wide">
                    Reserve Call
                  </h3>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                    Secure an alignment briefing directly with CEO Saqib. Dynamic real-time double booking check.
                  </p>
                </div>

                {errors.booking && (
                  <div id="booking-error-panel" className="bg-red-950/45 border border-red-900/60 p-3 rounded-none text-red-400 text-[11px] flex items-center gap-2 leading-relaxed font-sans font-medium animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping flex-shrink-0" />
                    <span>{errors.booking}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Name */}
                  <div className="space-y-1">
                    <label id="lbl-schedule-name" className="block text-[10px] uppercase tracking-wider text-neutral-400">Full Name *</label>
                    <input
                      id="input-schedule-name"
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                      placeholder="e.g. Saqib Sheikh"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && <p className="text-red-400 text-[10px] mt-0.5">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label id="lbl-schedule-email" className="block text-[10px] uppercase tracking-wider text-neutral-400">Email Address *</label>
                    <input
                      id="input-schedule-email"
                      type="email"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                      placeholder="e.g. saqib@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-0.5">{errors.email}</p>}
                  </div>
                </div>

                {/* Contact Information (Phone and Country Dropdown with list and codes) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Country Dropdown */}
                  <div className="space-y-1 sm:col-span-1">
                    <label id="lbl-schedule-country" className="block text-[10px] uppercase tracking-wider text-neutral-400">Country *</label>
                    <select
                      id="select-schedule-country"
                      value={selectedCountry.code}
                      onChange={(e) => {
                        const found = countries.find((c) => c.code === e.target.value);
                        if (found) setSelectedCountry(found);
                      }}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-2 py-1.5 text-white focus:outline-none focus:border-neutral-500 transition-colors text-xs appearance-none cursor-pointer"
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code} className="bg-neutral-950 text-white">
                          {c.flag} {c.name} ({c.dialCode || "Intl"})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Phone Number Input */}
                  <div className="space-y-1 sm:col-span-2">
                    <label id="lbl-schedule-phone" className="block text-[10px] uppercase tracking-wider text-neutral-400">Phone Number *</label>
                    <div className="flex gap-1.5">
                      <span className="bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 rounded-sm text-xs text-neutral-400 font-mono flex items-center justify-center select-none">
                        {selectedCountry.dialCode || "Intl"}
                      </span>
                      <input
                        id="input-schedule-phone"
                        type="tel"
                        className="flex-1 bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                        placeholder="e.g. 3390003337"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    {errors.phone && <p className="text-red-400 text-[10px] mt-0.5">{errors.phone}</p>}
                  </div>
                </div>

                {/* Date Picker (Premium Interactive custom virtual calendar picker) */}
                <div className="space-y-1 relative">
                  <label id="lbl-schedule-date" className="block text-[10px] uppercase tracking-wider text-neutral-400">Select Date *</label>
                  
                  <button
                    id="btn-calendar-trigger"
                    type="button"
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-2 text-left text-white focus:outline-none focus:border-white transition-colors text-xs flex items-center justify-between cursor-pointer group hover:border-neutral-500"
                  >
                    <span className="flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
                      <span className="font-medium">
                        {date
                          ? new Date(date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "Choose Preferred Consultation Date..."}
                      </span>
                    </span>
                    <span className="text-[10px] text-neutral-550 group-hover:text-neutral-300 font-mono transition-colors">
                      {isCalendarOpen ? "Close ▲" : "Open Calendar ▼"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isCalendarOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        id="calendar-popover"
                        className="absolute left-0 right-0 mt-1.5 bg-neutral-950 border border-neutral-800 p-4 rounded-lg shadow-2xl z-40 space-y-3.5"
                      >
                        {/* Month / Year Navigator */}
                        <div className="flex items-center justify-between pb-2 border-b border-neutral-900">
                          <button
                            type="button"
                            onClick={prevMonth}
                            className="p-1 px-2.5 text-neutral-450 hover:text-white hover:bg-neutral-800 rounded transition-colors text-xs select-none"
                          >
                            ◀
                          </button>
                          
                          <div className="flex items-center gap-1.5">
                            {/* Month Select */}
                            <select
                              value={currentMonth}
                              onChange={(e) => setCurrentMonth(parseInt(e.target.value))}
                              className="bg-neutral-900 border border-neutral-800 text-white rounded px-2.5 py-0.5 text-xs focus:outline-none cursor-pointer"
                            >
                              {months.map((m, idx) => (
                                <option key={m} value={idx}>{m}</option>
                              ))}
                            </select>

                            {/* Year Select */}
                            <select
                              value={currentYear}
                              onChange={(e) => setCurrentYear(parseInt(e.target.value))}
                              className="bg-neutral-900 border border-neutral-800 text-white rounded px-2.5 py-0.5 text-xs focus:outline-none cursor-pointer"
                            >
                              {years.map((y) => (
                                <option key={y} value={y}>{y}</option>
                              ))}
                            </select>
                          </div>

                          <button
                            type="button"
                            onClick={nextMonth}
                            className="p-1 px-2.5 text-neutral-450 hover:text-white hover:bg-neutral-800 rounded transition-colors text-xs select-none"
                          >
                            ▶
                          </button>
                        </div>

                        {/* Weekday codes */}
                        <div className="grid grid-cols-7 text-center text-neutral-500 font-mono text-[9px] uppercase tracking-wider font-bold">
                          {dayNames.map((name) => (
                            <div key={name}>{name}</div>
                          ))}
                        </div>

                        {/* Days list */}
                        <div className="grid grid-cols-7 gap-y-1 text-center">
                          {cells}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {errors.date && <p className="text-red-400 text-[10px] mt-0.5">{errors.date}</p>}
                </div>

                {/* Time Slot Picker (Categorized into Afternoon and Night sessions) */}
                <div className="space-y-3">
                  <label id="lbl-schedule-time" className="block text-[10px] uppercase tracking-wider text-neutral-400">Select Time Slot *</label>
                  
                  {date && unavailableDates.includes(date) ? (
                    <div className="p-4 bg-red-950/20 border border-red-900/30 text-red-400 rounded-lg text-center text-[11px] leading-relaxed font-sans flex flex-col items-center justify-center gap-1">
                      <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                      <span className="font-semibold text-white">Full Day Calendar Blackout</span>
                      <span>This date has been set to fully unavailable by Saqib. Please select another date from the calendar.</span>
                    </div>
                  ) : (
                    <>
                      {/* Afternoon slots */}
                      <div className="space-y-1.5">
                        <span className="block text-[10px] text-neutral-500 tracking-wider uppercase font-mono">Afternoon Session</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {afternoonSlots.map((slot) => {
                            const booked = isSlotBooked(slot);
                            return (
                              <button
                                id={`btn-time-slot-${slot.replace(/\s+/g, "-")}`}
                                key={slot}
                                type="button"
                                disabled={booked}
                                onClick={() => setTime(slot)}
                                className={`px-3 py-2 rounded-sm text-[11px] font-mono border transition-all text-left flex items-center justify-between cursor-pointer ${
                                  booked
                                    ? "bg-neutral-950 border-neutral-900/60 text-neutral-600 line-through opacity-40 cursor-not-allowed select-none"
                                    : time === slot
                                    ? "bg-white border-white text-black font-semibold shadow-md translate-y-[-1px]"
                                    : "bg-neutral-950 border-neutral-800 text-neutral-450 hover:border-neutral-600 hover:text-white"
                                }`}
                              >
                                <span className="flex items-center gap-1.5">
                                  <span>{slot}</span>
                                  {booked && (
                                    <span className="text-[8px] uppercase tracking-wider text-red-500 font-bold border border-red-950/45 px-1 bg-red-950/20 leading-none">
                                      Booked
                                    </span>
                                  )}
                                </span>
                                {time === slot && !booked && <Clock className="w-3.5 h-3.5 text-black" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Night slots */}
                      <div className="space-y-1.5">
                        <span className="block text-[10px] text-neutral-500 tracking-wider uppercase font-mono">Night Session</span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {nightSlots.map((slot) => {
                            const booked = isSlotBooked(slot);
                            return (
                              <button
                                id={`btn-time-slot-${slot.replace(/\s+/g, "-")}`}
                                key={slot}
                                type="button"
                                disabled={booked}
                                onClick={() => setTime(slot)}
                                className={`px-3 py-2 rounded-sm text-[11px] font-mono border transition-all text-left flex items-center justify-between cursor-pointer ${
                                  booked
                                    ? "bg-neutral-950 border-neutral-900/60 text-neutral-600 line-through opacity-40 cursor-not-allowed select-none"
                                    : time === slot
                                    ? "bg-white border-white text-black font-semibold shadow-md translate-y-[-1px]"
                                    : "bg-neutral-950 border-neutral-800 text-neutral-450 hover:border-neutral-600 hover:text-white"
                                }`}
                              >
                                <span className="flex items-center gap-1.5 select-none">
                                  <span>{slot.replace(' – ', ' - ')}</span>
                                  {booked && (
                                    <span className="text-[8px] uppercase tracking-wider text-red-500 font-bold border border-red-950/45 px-1 bg-red-950/20 leading-none">
                                      Booked
                                    </span>
                                  )}
                                </span>
                                {time === slot && !booked && <Clock className="w-3.5 h-3.5 text-black" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {errors.time && <p className="text-red-400 text-[10px] mt-0.5">{errors.time}</p>}
                </div>

                {/* Preferred Contact Time */}
                <div className="space-y-1">
                  <label id="lbl-schedule-prefer-time" className="block text-[10px] uppercase tracking-wider text-neutral-400">Preferred Contact Time (Optional)</label>
                  <input
                    id="input-schedule-prefer-time"
                    type="text"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-650 focus:outline-none focus:border-neutral-500 transition-colors text-xs"
                    placeholder="What's the best time to reach you?"
                    value={preferTime}
                    onChange={(e) => setPreferTime(e.target.value)}
                  />
                </div>

                {/* Additional Notes */}
                <div className="space-y-1">
                  <label id="lbl-schedule-notes" className="block text-[10px] uppercase tracking-wider text-neutral-400">Discussion Notes (Optional)</label>
                  <textarea
                    id="textarea-schedule-notes"
                    rows={1.5}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-sm px-3 py-1.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs resize-none"
                    placeholder="Topics you want addressed..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>



                {/* Unified Reserve Button */}
                <div className="pt-4">
                  <button
                    id="btn-submit-schedule"
                    type="submit"
                    disabled={loading}
                    className="w-full bg-white hover:bg-[#D9D9D9] text-black font-bold py-3.5 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Clock className="w-4 h-4 text-black" />}
                    <span>Reserve</span>
                  </button>
                </div>
              </form>
            ) : (
              /* Success Stage */
              <div className="p-6 text-center space-y-4 overflow-y-auto max-h-[88vh]">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white mb-1">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-light text-white tracking-wide">
                    Reservation Secured
                  </h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed font-sans">
                    Splendid! Your booking brief with Saqib is successfully secured for <span className="text-white font-medium">{date}</span> at <span className="text-white font-medium">{time}</span> on our executive panel.
                  </p>
                </div>

<<<<<<< HEAD
                <div className="pt-4">
=======
                <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-none space-y-2 max-w-sm mx-auto">
                  <p className="text-[9px] uppercase tracking-wider text-neutral-500 font-mono">
                    Direct Calendar Lock-in
                  </p>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Avoid booking collision. Tap below to instantly lock this slot in with Saqib directly via WhatsApp.
                  </p>
                  <button
                    id="btn-success-whatsapp-schedule"
                    onClick={() => {
                      const formattedPhone = selectedCountry.dialCode ? `${selectedCountry.dialCode} ${phone}` : phone;
                      const msg = formatWhatsAppSchedule({ 
                        name, 
                        email, 
                        date, 
                        time, 
                        notes,
                        phone: formattedPhone,
                        country: selectedCountry.name,
                        preferTime,
                        contactPriority: "WhatsApp"
                      });
                      triggerWhatsAppRedirect(msg);
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-none py-2 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Lock on WhatsApp
                  </button>
                  {generatedMailtoUrl && (
                    <a
                      id="btn-success-schedule-email-backup"
                      href={generatedMailtoUrl}
                      className="w-full bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-800 rounded-none py-2 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors mt-2 font-semibold animate-pulse"
                    >
                      <Mail className="w-3.5 h-3.5 text-neutral-450" />
                      Draft Email (Backup Option)
                    </a>
                  )}
                </div>

                <div className="pt-2">
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
                  <button
                    id="btn-close-schedule-success"
                    onClick={onClose}
                    className="bg-white hover:bg-[#D9D9D9] text-black w-full font-bold text-xs uppercase tracking-widest py-3 px-8 transition-colors cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
