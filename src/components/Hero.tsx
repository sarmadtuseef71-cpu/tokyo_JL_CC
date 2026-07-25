import Image from "next/image";
import { ArrowRight, MapPin, Building2, Phone, Award } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  const phoneDisplay = "0336-6607116";
  const rawNumber = "923366607116";
  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello! I would like to inquire about Japanese language courses and study guidance.")}`;

  return (
    <section className="relative bg-white pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-soft-mist">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          {/* 1. Centered Logo (No surrounding box/card) */}
          <div className="mb-6 flex justify-center">
            <Image
              src="/logo/tokyo_japneese_language_and_culture_institute_logo.png"
              alt="Tokyo Japanese Language & Culture Institute"
              width={96}
              height={96}
              className="h-16 sm:h-20 w-auto object-contain"
              priority
            />
          </div>

          {/* 2. Physical Classes Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-heritage-gold/30 bg-soft-mist px-4 py-1.5 text-xs sm:text-sm font-medium text-tokyo-navy mb-6">
            <MapPin className="h-4 w-4 text-japan-red shrink-0" />
            <span className="font-inter">
              Physical Classes in Sialkot | Call <strong>{phoneDisplay}</strong>
            </span>
          </div>

          {/* 3. Main Title / Tagline */}
          <h1 className="font-montserrat text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-tokyo-navy leading-tight">
            Learn Japanese. <br className="hidden sm:inline" />
            <span className="text-tokyo-navy">Understand Japan. </span>
            <span className="text-japan-red">Build Your Future.</span>
          </h1>

          {/* Subheading / Descriptor */}
          <p className="mt-5 text-lg sm:text-xl font-semibold text-tokyo-navy/80 font-montserrat max-w-3xl">
            Education, Cultural Training &amp; Study-in-Japan Consultancy
          </p>

          {/* Detailed Paragraph */}
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-tokyo-navy/70 font-inter max-w-2xl">
            Master Japanese language skills from beginner to advanced levels, prepare for JLPT exams, embrace Japanese cultural values, and receive direct, authentic guidance for studying in Japan.
          </p>

          {/* Call to Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href="#apply"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-japan-red px-8 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-japan-red/90 transition-all duration-200 font-inter"
            >
              <span>Start Your Application</span>
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-tokyo-navy/20 bg-white px-8 py-3.5 text-base font-semibold text-tokyo-navy shadow-xs hover:bg-soft-mist transition-all duration-200 font-inter"
            >
              <WhatsAppIcon className="h-5 w-5 text-emerald-600" />
              <span>WhatsApp Inquiry</span>
            </a>

            <a
              href={`tel:${phoneDisplay}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-tokyo-navy/20 bg-soft-mist px-6 py-3.5 text-base font-semibold text-tokyo-navy hover:bg-white transition-all duration-200 font-inter"
            >
              <Phone className="h-4 w-4 text-tokyo-navy" />
              <span>Call {phoneDisplay}</span>
            </a>
          </div>

          {/* Key Highlights Cards */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left w-full">
            <div className="rounded-xl border border-tokyo-navy/10 bg-soft-mist/60 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-tokyo-navy/10 text-tokyo-navy">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="font-montserrat font-bold text-sm text-tokyo-navy">Sialkot Institute</h3>
              </div>
              <p className="font-inter text-xs text-tokyo-navy/70 leading-normal">
                On-campus physical classes on Kachehri Road, opposite Honda Showroom. Phone: {phoneDisplay}.
              </p>
            </div>

            <div className="rounded-xl border border-tokyo-navy/10 bg-soft-mist/60 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-japan-red/10 text-japan-red">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-montserrat font-bold text-sm text-tokyo-navy">Culture &amp; Manners</h3>
              </div>
              <p className="font-inter text-xs text-tokyo-navy/70 leading-normal">
                Beyond language: respect, discipline, punctuality, and authentic Japanese etiquette.
              </p>
            </div>

            <div className="rounded-xl border border-tokyo-navy/10 bg-soft-mist/60 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-heritage-gold/20 text-tokyo-navy">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="font-montserrat font-bold text-sm text-tokyo-navy">Nationwide Applications</h3>
              </div>
              <p className="font-inter text-xs text-tokyo-navy/70 leading-normal">
                Students from all cities across Pakistan are welcome to apply for physical classes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
