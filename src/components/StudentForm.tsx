"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Info, Loader2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    whatsapp: "",
    email: "",
    city: "",
    educationLevel: "",
    institution: "",
    occupation: "",
    japaneseLevel: "",
    mainGoal: "",
    preferredTiming: "",
    expectedStartDate: "",
    discoverySource: "",
    website_url: "", // Honeypot field
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Helper to get formatted WhatsApp phone number from ENV (Country code format)
  const getWhatsAppNumber = () => {
    const envNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92336607116";
    let cleaned = envNum.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "92" + cleaned.slice(1);
    }
    return cleaned;
  };

  // Form validation helper
  const validateForm = () => {
    if (
      !formData.fullName.trim() ||
      !formData.age ||
      !formData.whatsapp.trim() ||
      !formData.city.trim() ||
      !formData.educationLevel ||
      !formData.institution.trim() ||
      !formData.japaneseLevel ||
      !formData.mainGoal ||
      !formData.preferredTiming ||
      !formData.expectedStartDate ||
      !formData.discoverySource
    ) {
      setErrorMsg("Please fill out all required fields marked with *.");
      return false;
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setErrorMsg("Please enter a valid email address.");
        return false;
      }
    }

    return true;
  };

  // Generate WhatsApp pre-filled text link
  const generateWhatsAppLink = () => {
    const rawNumber = getWhatsAppNumber();
    const formattedText = `New Student Application

Name: ${formData.fullName.trim() || "N/A"}
Age: ${formData.age || "N/A"}
Gender: ${formData.gender || "N/A"}
WhatsApp: ${formData.whatsapp.trim() || "N/A"}
Email: ${formData.email.trim() || "N/A"}
City: ${formData.city.trim() || "N/A"}
Education: ${formData.educationLevel || "N/A"}
Institution: ${formData.institution.trim() || "N/A"}
Occupation: ${formData.occupation.trim() || "N/A"}
Japanese Level: ${formData.japaneseLevel || "N/A"}
Main Goal: ${formData.mainGoal || "N/A"}
Preferred Timing: ${formData.preferredTiming || "N/A"}
Expected Start Date: ${formData.expectedStartDate || "N/A"}
How They Heard About Us: ${formData.discoverySource || "N/A"}`;

    return `https://wa.me/${rawNumber}?text=${encodeURIComponent(formattedText)}`;
  };

  // Button 1 Handler: Submit Application via SMTP
  const handleSubmitEmail = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMsg(
          data.message ||
            "Thank you. Your application has been received. Our team will contact you shortly."
        );
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.error ||
            "We could not submit your application by email. Please try again or use WhatsApp instead."
        );
      }
    } catch {
      setErrorMsg(
        "We could not submit your application by email. Please try again or use WhatsApp instead."
      );
    } finally {
      setLoading(false);
    }
  };

  // Button 2 Handler: Submit Through WhatsApp
  const handleWhatsAppClick = () => {
    setErrorMsg("");
    if (!validateForm()) {
      return;
    }

    const url = generateWhatsAppLink();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="apply" className="bg-white py-16 lg:py-24 border-b border-soft-mist">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-montserrat text-xs sm:text-sm font-semibold tracking-wider text-heritage-gold uppercase">
              Admissions &amp; Registration
            </span>
            <h2 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-tokyo-navy tracking-tight">
              Student Application Form
            </h2>
            <p className="mt-4 font-inter text-base sm:text-lg text-tokyo-navy/70 leading-relaxed">
              Please fill out your details below to register your application for physical classes in Sialkot. Applications are welcome from students across Pakistan.
            </p>
          </div>
        </ScrollReveal>

        {/* Privacy Note Box */}
        <div className="mt-8 max-w-4xl mx-auto rounded-xl bg-soft-mist p-4 border border-tokyo-navy/10 flex items-start gap-3">
          <Info className="h-5 w-5 text-tokyo-navy shrink-0 mt-0.5" />
          <p className="font-inter text-xs sm:text-sm text-tokyo-navy/80 leading-relaxed">
            <strong>Privacy Note:</strong> We do NOT collect CNIC numbers, passport details, bank statements, or academic certificates on this initial form. Classes are conducted physically at our institute on Kachehri Road, Sialkot.
          </p>
        </div>

        <div className="mt-10 max-w-4xl mx-auto rounded-2xl bg-white p-6 sm:p-10 shadow-xs border border-tokyo-navy/10">
          {submitted ? (
            <div className="text-center py-12 space-y-6 animate-in fade-in duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="font-montserrat font-bold text-2xl text-tokyo-navy">
                Application Received!
              </h3>
              <p className="font-inter text-base text-tokyo-navy/70 max-w-lg mx-auto">
                {successMsg}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-emerald-700 transition font-inter"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Send Copy on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSuccessMsg("");
                  }}
                  className="w-full sm:w-auto rounded-lg border border-tokyo-navy/20 px-6 py-3.5 text-sm font-semibold text-tokyo-navy hover:bg-soft-mist transition font-inter cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitEmail} className="space-y-6">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Do not fill this</label>
                <input
                  type="text"
                  id="website_url"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website_url}
                  onChange={handleChange}
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-red-50 p-5 border border-red-200 text-red-900 text-sm font-inter space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-red-900">Submission Notice</p>
                      <p className="mt-1 leading-relaxed text-red-800">{errorMsg}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-red-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <span className="text-xs text-red-700 font-medium">
                      Or submit your application directly via WhatsApp:
                    </span>
                    <button
                      type="button"
                      onClick={handleWhatsAppClick}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition cursor-pointer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Submit Through WhatsApp</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Full Name <span className="text-japan-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Muhammad Ali"
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Age */}
                <div>
                  <label htmlFor="age" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Age <span className="text-japan-red">*</span>
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    required
                    min="12"
                    max="80"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="e.g. 20"
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Gender (Optional) */}
                <div>
                  <label htmlFor="gender" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Gender <span className="text-tokyo-navy/50 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                {/* WhatsApp Number */}
                <div>
                  <label htmlFor="whatsapp" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    WhatsApp Number <span className="text-japan-red">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="e.g. 0336 6607116"
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Email (Optional) */}
                <div>
                  <label htmlFor="email" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Email Address <span className="text-tokyo-navy/50 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. student@email.com"
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Current City */}
                <div>
                  <label htmlFor="city" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Current City <span className="text-japan-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Sialkot, Lahore, Gujranwala..."
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Education Level */}
                <div>
                  <label htmlFor="educationLevel" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Highest Education Level <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="educationLevel"
                    name="educationLevel"
                    required
                    value={formData.educationLevel}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Education Level</option>
                    <option value="Matric / O-Levels">Matric / O-Levels</option>
                    <option value="Intermediate / A-Levels">Intermediate / A-Levels</option>
                    <option value="Bachelor's Degree">Bachelor&apos;s Degree</option>
                    <option value="Master's Degree or Higher">Master&apos;s Degree or Higher</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* School, College, or University */}
                <div>
                  <label htmlFor="institution" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    School, College, or University <span className="text-japan-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="institution"
                    name="institution"
                    required
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="Name of your institution"
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Occupation (Optional) */}
                <div>
                  <label htmlFor="occupation" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Current Occupation <span className="text-tokyo-navy/50 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    placeholder="e.g. Student, Working Professional..."
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition"
                  />
                </div>

                {/* Japanese Language Level */}
                <div>
                  <label htmlFor="japaneseLevel" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Japanese Language Level <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="japaneseLevel"
                    name="japaneseLevel"
                    required
                    value={formData.japaneseLevel}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Language Level</option>
                    <option value="Complete Beginner">Complete Beginner</option>
                    <option value="Basic Hiragana / Katakana">Basic Hiragana / Katakana</option>
                    <option value="JLPT N5 Level">JLPT N5 Level</option>
                    <option value="JLPT N4 Level">JLPT N4 Level</option>
                    <option value="JLPT N3 or Higher">JLPT N3 or Higher</option>
                  </select>
                </div>

                {/* Main Goal */}
                <div>
                  <label htmlFor="mainGoal" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Main Goal <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="mainGoal"
                    name="mainGoal"
                    required
                    value={formData.mainGoal}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Main Goal</option>
                    <option value="Study in Japan (Higher Education)">Study in Japan (Higher Education)</option>
                    <option value="JLPT Certification Only">JLPT Certification Only</option>
                    <option value="Business & Career Opportunities">Business &amp; Career Opportunities</option>
                    <option value="Cultural Interest & Conversation">Cultural Interest &amp; Conversation</option>
                  </select>
                </div>

                {/* Preferred Class Timing */}
                <div>
                  <label htmlFor="preferredTiming" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Preferred Class Timing <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="preferredTiming"
                    name="preferredTiming"
                    required
                    value={formData.preferredTiming}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Batch Timing</option>
                    <option value="Morning Batch">Morning Batch</option>
                    <option value="Afternoon Batch">Afternoon Batch</option>
                    <option value="Evening Batch">Evening Batch</option>
                  </select>
                </div>

                {/* Expected Start Date */}
                <div>
                  <label htmlFor="expectedStartDate" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    Expected Start Date <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="expectedStartDate"
                    name="expectedStartDate"
                    required
                    value={formData.expectedStartDate}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Start Preference</option>
                    <option value="Immediate / Next Available Batch">Immediate / Next Available Batch</option>
                    <option value="Within 1 Month">Within 1 Month</option>
                    <option value="Within 3 Months">Within 3 Months</option>
                  </select>
                </div>

                {/* How They Heard About Us */}
                <div>
                  <label htmlFor="discoverySource" className="block font-inter text-xs font-semibold text-tokyo-navy uppercase tracking-wider mb-2">
                    How Did You Hear About Us? <span className="text-japan-red">*</span>
                  </label>
                  <select
                    id="discoverySource"
                    name="discoverySource"
                    required
                    value={formData.discoverySource}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-tokyo-navy/20 px-4 py-3 text-sm text-tokyo-navy focus:border-japan-red focus:ring-1 focus:ring-japan-red focus:outline-none transition bg-white"
                  >
                    <option value="">Select Option</option>
                    <option value="Social Media (Facebook/Instagram/TikTok)">Social Media (Facebook/Instagram/TikTok)</option>
                    <option value="Friend or Family Recommendation">Friend or Family Recommendation</option>
                    <option value="Google / Search Engine">Google / Search Engine</option>
                    <option value="Flyer or Outdoor Banner">Flyer or Outdoor Banner</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons: Button 1 (Submit Application) & Button 2 (Submit Through WhatsApp) */}
              <div className="pt-6 border-t border-soft-mist flex flex-col sm:flex-row items-center justify-center gap-4">
                {/* Button 1: Submit Application */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-japan-red px-8 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-japan-red/90 transition duration-200 font-inter cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>

                {/* Button 2: Submit Through WhatsApp */}
                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-emerald-700 transition duration-200 font-inter cursor-pointer disabled:opacity-60"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Submit Through WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
