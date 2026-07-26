"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phoneDisplay = "0336-6607116";
  const envNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92336607116";
  let rawNumber = envNum.replace(/\D/g, "");
  if (rawNumber.startsWith("0")) {
    rawNumber = "92" + rawNumber.slice(1);
  }
  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello! I would like to inquire about Japanese language courses and study guidance.")}`;

  const navItems = [
    { label: "What We Offer", href: "#offerings" },
    { label: "Cultural Values", href: "#values" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Apply Now", href: "#apply" },
    { label: "Location & Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-soft-mist">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 sm:h-22 items-center justify-between gap-6 xl:gap-8">
          {/* Logo & Brand Name Lockup */}
          <a href="#" className="flex items-center gap-3 shrink-0 group py-1">
            <Image
              src="/logo/tokyo_japneese_language_and_culture_institute_logo.png"
              alt="Tokyo Japanese Language & Culture Institute"
              width={44}
              height={44}
              className="h-10 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
            <div className="flex flex-col">
              <span className="font-montserrat font-bold text-sm sm:text-base xl:text-lg text-tokyo-navy leading-tight whitespace-nowrap">
                Tokyo Japanese Language
              </span>
              <span className="font-inter text-xs text-tokyo-navy/70 tracking-wide font-medium whitespace-nowrap">
                &amp; Culture Institute • Sialkot
              </span>
            </div>
          </a>

          {/* Desktop Navigation Bar (Spacious layout) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0" aria-label="Main Navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-inter text-xs xl:text-sm font-medium text-tokyo-navy/85 hover:text-japan-red transition-colors duration-150 whitespace-nowrap px-1 py-2"
              >
                {item.label}
              </a>
            ))}

            {/* Divider */}
            <div className="h-5 w-px bg-tokyo-navy/15 mx-1" />

            {/* Phone Number */}
            <a
              href={`tel:${phoneDisplay}`}
              className="flex items-center gap-2 font-inter text-xs xl:text-sm font-bold text-tokyo-navy hover:text-japan-red transition-colors whitespace-nowrap px-1"
            >
              <Phone className="h-3.5 w-3.5 text-tokyo-navy" />
              <span>{phoneDisplay}</span>
            </a>

            {/* WhatsApp Inquiry Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-japan-red px-4 py-2.5 text-xs xl:text-sm font-semibold text-white shadow-xs hover:bg-japan-red/90 transition duration-150 font-inter whitespace-nowrap ml-1"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-tokyo-navy hover:bg-soft-mist focus:outline-none focus:ring-2 focus:ring-tokyo-navy cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-soft-mist bg-white px-4 pt-2 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3 pt-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-medium text-tokyo-navy hover:bg-soft-mist hover:text-japan-red transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-soft-mist space-y-3">
            <a
              href={`tel:${phoneDisplay}`}
              className="flex items-center justify-center gap-2 font-inter text-sm font-semibold text-tokyo-navy py-2"
            >
              <Phone className="h-4 w-4 text-tokyo-navy" />
              <span>Phone: {phoneDisplay}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-japan-red px-4 py-3 text-base font-semibold text-white shadow-xs hover:bg-japan-red/90 transition font-inter"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
