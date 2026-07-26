"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Shield, FileText, AlertTriangle, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "disclaimer" | null>(null);

  const phoneDisplay = "0336-6607116";
  const envNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92336607116";
  let rawNumber = envNum.replace(/\D/g, "");
  if (rawNumber.startsWith("0")) {
    rawNumber = "92" + rawNumber.slice(1);
  }
  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello! I would like to inquire about Japanese language courses and study guidance.")}`;

  return (
    <footer className="bg-tokyo-navy text-white pt-16 pb-12 border-t border-tokyo-navy/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Institute Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/tokyo_japneese_language_and_culture_institute_logo.png"
                alt="Tokyo Japanese Language & Culture Institute"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-base text-white leading-tight">
                  Tokyo Japanese Language
                </span>
                <span className="font-inter text-xs text-white/70 tracking-wide font-medium">
                  &amp; Culture Institute
                </span>
              </div>
            </div>

            <p className="font-montserrat text-xs font-semibold text-heritage-gold tracking-wider uppercase">
              Education, Cultural Training &amp; Study-in-Japan Consultancy
            </p>

            <p className="font-inter text-xs text-white/70 leading-relaxed">
              &ldquo;Learn Japanese. Understand Japan. Build Your Future.&rdquo; Physical classes conducted on-campus in Sialkot, Pakistan.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-montserrat font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-inter text-xs text-white/80">
              <li>
                <a href="#offerings" className="hover:text-japan-red transition-colors">
                  What We Offer
                </a>
              </li>
              <li>
                <a href="#values" className="hover:text-japan-red transition-colors">
                  Japanese Cultural Values
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-japan-red transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#apply" className="hover:text-japan-red transition-colors">
                  Student Application Form
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-japan-red transition-colors">
                  Location &amp; Contact Information
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Summary & Leadership */}
          <div>
            <h4 className="font-montserrat font-bold text-sm text-white uppercase tracking-wider mb-4">
              Campus Contact &amp; Leadership
            </h4>
            <ul className="space-y-3 font-inter text-xs text-white/80">
              <li className="pb-2 border-b border-white/10">
                <span className="block text-heritage-gold font-semibold uppercase tracking-wider text-3xs">Managing Director</span>
                <span className="font-montserrat font-bold text-sm text-white">Zeshan Haider</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-japan-red shrink-0 mt-0.5" />
                <span>Kachehri Road, Opposite Honda Showroom, Sialkot, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-heritage-gold shrink-0" />
                <a href={`tel:${phoneDisplay}`} className="hover:underline text-white/90">
                  Phone: {phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-white/90"
                >
                  WhatsApp: {phoneDisplay}
                </a>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <span className="block font-montserrat text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                Follow Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/tokyojapaneseinstitute/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-pink-600 text-white font-inter text-xs transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://web.facebook.com/profile.php?id=61592246558995"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-blue-600 text-white font-inter text-xs transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="https://www.tiktok.com/@tokyojapaneseinsi?_r=1&_t=ZS-98Ks4M0h44N"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/30 text-white font-inter text-xs transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Official Disclaimers & Policies */}
          <div>
            <h4 className="font-montserrat font-bold text-sm text-white uppercase tracking-wider mb-4">
              Policies &amp; Legal
            </h4>
            <ul className="space-y-2.5 font-inter text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("privacy")}
                  className="hover:text-japan-red transition-colors text-left inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("terms")}
                  className="hover:text-japan-red transition-colors text-left inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Terms &amp; Conditions</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal("disclaimer")}
                  className="hover:text-japan-red transition-colors text-left inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Legal Disclaimer</span>
                </button>
              </li>
            </ul>

            <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 text-3xs text-white/60 font-inter leading-normal">
              Notice: We do not offer guaranteed visas, guaranteed university admissions, or employment promises.
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-inter text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} Tokyo Japanese Language &amp; Culture Institute. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => setActiveModal("privacy")} className="hover:underline cursor-pointer">
              Privacy
            </button>
            <button type="button" onClick={() => setActiveModal("terms")} className="hover:underline cursor-pointer">
              Terms
            </button>
            <button type="button" onClick={() => setActiveModal("disclaimer")} className="hover:underline cursor-pointer">
              Disclaimer
            </button>
          </div>
        </div>
      </div>

      {/* Modal Dialog Overlay */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 text-tokyo-navy shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 rounded-full p-2 text-tokyo-navy/60 hover:bg-soft-mist hover:text-tokyo-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Content Switch */}
            {activeModal === "privacy" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-tokyo-navy mb-2">
                  <Shield className="h-6 w-6 text-japan-red" />
                  <h3 className="font-montserrat font-bold text-xl">Privacy Policy</h3>
                </div>
                <div className="font-inter text-sm text-tokyo-navy/80 space-y-3 leading-relaxed">
                  <p>
                    Tokyo Japanese Language &amp; Culture Institute prioritizes the confidentiality and protection of student information.
                  </p>
                  <h4 className="font-bold text-tokyo-navy">1. Information Collection</h4>
                  <p>
                    We only collect basic student details provided through our inquiry form (such as Full Name, Contact WhatsApp Number, Education Level, and City) for educational advisement purposes.
                  </p>
                  <h4 className="font-bold text-tokyo-navy">2. Sensitive Documents</h4>
                  <p>
                    We do NOT collect CNIC numbers, passport documents, bank statements, or academic transcripts on this website. Any future official document submissions occur through secure, verified channels in accordance with institute policies.
                  </p>
                  <h4 className="font-bold text-tokyo-navy">3. Third-Party Sharing</h4>
                  <p>
                    Your personal information is strictly used for course registration and consultation. We do not sell or trade student data to third-party marketing companies.
                  </p>
                </div>
              </div>
            )}

            {activeModal === "terms" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-tokyo-navy mb-2">
                  <FileText className="h-6 w-6 text-japan-red" />
                  <h3 className="font-montserrat font-bold text-xl">Terms &amp; Conditions</h3>
                </div>
                <div className="font-inter text-sm text-tokyo-navy/80 space-y-3 leading-relaxed">
                  <p>
                    By accessing and registering with Tokyo Japanese Language &amp; Culture Institute, you agree to the following terms:
                  </p>
                  <h4 className="font-bold text-tokyo-navy">1. Physical Classroom Conduct</h4>
                  <p>
                    Classes are conducted physically at our Sialkot campus. Students are expected to maintain respect, punctuality, and discipline in accordance with Japanese cultural standards taught at the institute.
                  </p>
                  <h4 className="font-bold text-tokyo-navy">2. Course Enrollment</h4>
                  <p>
                    Course batch schedules, timings, and availability are subject to institute intake dates. Submitting an inquiry form does not automatically guarantee a reserved seat until confirmed by administration.
                  </p>
                </div>
              </div>
            )}

            {activeModal === "disclaimer" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-tokyo-navy mb-2">
                  <AlertTriangle className="h-6 w-6 text-japan-red" />
                  <h3 className="font-montserrat font-bold text-xl">Official Legal Disclaimer</h3>
                </div>
                <div className="font-inter text-sm text-tokyo-navy/80 space-y-3 leading-relaxed">
                  <p className="font-semibold text-japan-red">
                    Please read our communication rules and commitments carefully:
                  </p>
                  <p>
                    Tokyo Japanese Language &amp; Culture Institute is an educational and cultural training institute based in Sialkot, Pakistan.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>We do <strong>NOT</strong> offer guaranteed visas to Japan.</li>
                    <li>We do <strong>NOT</strong> claim a guaranteed 100% success rate or official government approval unless explicitly verified by relevant authorities.</li>
                    <li>We do <strong>NOT</strong> guarantee university or language school admission or job employment in Japan.</li>
                  </ul>
                  <p>
                    All guidance, document support, and education provided are designed to prepare students legitimately and ethically for their educational and cultural pursuits in Japan.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-soft-mist text-right">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-lg bg-tokyo-navy px-5 py-2 text-xs font-semibold text-white hover:bg-tokyo-navy/90 font-inter cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
