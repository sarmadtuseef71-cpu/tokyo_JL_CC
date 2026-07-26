import { MapPin, Phone, Clock, ExternalLink, User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function LocationContact() {
  const phoneDisplay = "0336-6607116";
  const envNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92336607116";
  let rawNumber = envNum.replace(/\D/g, "");
  if (rawNumber.startsWith("0")) {
    rawNumber = "92" + rawNumber.slice(1);
  }
  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello! I would like to inquire about Japanese language courses and study guidance.")}`;

  return (
    <section id="contact" className="bg-soft-mist py-16 lg:py-24 border-b border-soft-mist/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-montserrat text-xs sm:text-sm font-semibold tracking-wider text-heritage-gold uppercase">
              Visit &amp; Connect
            </span>
            <h2 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-tokyo-navy tracking-tight">
              Location &amp; Contact
            </h2>
            <p className="mt-4 font-inter text-base sm:text-lg text-tokyo-navy/70 leading-relaxed">
              Get in touch with our institute administration or visit our physical campus in Sialkot.
            </p>
          </div>
        </ScrollReveal>

        {/* Physical Class Notice Badge */}
        <div className="mt-8 max-w-3xl mx-auto rounded-xl bg-white p-5 border border-tokyo-navy/10 text-center shadow-xs">
          <p className="font-inter text-sm text-tokyo-navy font-semibold">
            Applications are welcome from across Pakistan. Classes are currently conducted physically at our Sialkot institute.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="rounded-2xl bg-white p-8 shadow-xs border border-tokyo-navy/10 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-montserrat font-bold text-xl text-tokyo-navy mb-6">
                Institute Contact Information
              </h3>

              <ul className="space-y-6">
                {/* Physical Address */}
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-soft-mist text-tokyo-navy shrink-0 mt-1">
                    <MapPin className="h-6 w-6 text-japan-red" />
                  </div>
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider">
                      Campus Address
                    </span>
                    <p className="font-montserrat font-bold text-base text-tokyo-navy mt-0.5">
                      Kachehri Road, Opposite Honda Showroom
                    </p>
                    <p className="font-inter text-sm text-tokyo-navy/70">
                      Sialkot, Punjab, Pakistan
                    </p>
                  </div>
                </li>

                {/* Director / Representative Contact */}
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-soft-mist text-tokyo-navy shrink-0 mt-1">
                    <User className="h-6 w-6 text-tokyo-navy" />
                  </div>
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider">
                      Managing Director / Founder
                    </span>
                    <p className="font-montserrat font-bold text-lg text-tokyo-navy mt-0.5">
                      Zeshan Haider
                    </p>
                    <p className="font-inter text-xs text-tokyo-navy/60">
                      Tokyo Japanese Language &amp; Culture Institute
                    </p>
                  </div>
                </li>

                {/* Telephone Contact */}
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-soft-mist text-tokyo-navy shrink-0 mt-1">
                    <Phone className="h-6 w-6 text-tokyo-navy" />
                  </div>
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider">
                      Official Contact Number
                    </span>
                    <p className="font-montserrat font-bold text-lg text-tokyo-navy mt-0.5">
                      <a href={`tel:${phoneDisplay}`} className="hover:text-japan-red transition-colors">
                        {phoneDisplay}
                      </a>
                    </p>
                    <p className="font-inter text-xs text-tokyo-navy/60">
                      Direct line for admissions &amp; class inquiries
                    </p>
                  </div>
                </li>

                {/* WhatsApp */}
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shrink-0 mt-1">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider">
                      WhatsApp Messaging
                    </span>
                    <p className="font-montserrat font-bold text-base text-tokyo-navy mt-0.5">
                      {phoneDisplay}
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-inter text-xs font-semibold text-japan-red hover:underline mt-1"
                    >
                      <span>Start WhatsApp Chat</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </li>

                {/* Opening Hours */}
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-soft-mist text-tokyo-navy shrink-0 mt-1">
                    <Clock className="h-6 w-6 text-heritage-gold" />
                  </div>
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider">
                      Campus Office Hours
                    </span>
                    <p className="font-inter font-medium text-sm text-tokyo-navy mt-0.5">
                      Monday &ndash; Saturday (Contact desk for current batch timing schedules)
                    </p>
                  </div>
                </li>
                {/* Social Media Links */}
                <li className="flex items-start gap-4 pt-2 border-t border-soft-mist">
                  <div>
                    <span className="block font-inter text-xs font-semibold text-tokyo-navy/50 uppercase tracking-wider mb-2">
                      Connect On Social Media
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href="https://www.instagram.com/tokyojapaneseinstitute/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-50 text-pink-600 font-inter text-xs font-semibold hover:bg-pink-100 transition-colors"
                      >
                        Instagram
                      </a>
                      <a
                        href="https://web.facebook.com/profile.php?id=61592246558995"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 font-inter text-xs font-semibold hover:bg-blue-100 transition-colors"
                      >
                        Facebook
                      </a>
                      <a
                        href="https://www.tiktok.com/@tokyojapaneseinsi?_r=1&_t=ZS-98Ks4M0h44N"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-900 font-inter text-xs font-semibold hover:bg-gray-200 transition-colors"
                      >
                        TikTok
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Map & Direction Card */}
          <div className="rounded-2xl bg-white p-8 shadow-xs border border-tokyo-navy/10 flex flex-col justify-between">
            <div>
              <h3 className="font-montserrat font-bold text-xl text-tokyo-navy mb-4">
                Location Map &amp; Directions
              </h3>
              <p className="font-inter text-sm text-tokyo-navy/70 mb-6">
                Conveniently located on Kachehri Road directly opposite Honda Showroom in Sialkot. Easily accessible for students across Sialkot and surrounding cities.
              </p>

              {/* Location Card */}
              <div className="relative w-full h-64 rounded-xl bg-soft-mist border border-tokyo-navy/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                <MapPin className="h-10 w-10 text-japan-red mb-3" />
                <span className="font-montserrat font-bold text-base text-tokyo-navy">
                  Sialkot Campus Location
                </span>
                <span className="font-inter text-xs text-tokyo-navy/70 mt-1 max-w-xs">
                  Kachehri Road, Opposite Honda Showroom, Sialkot, Pakistan
                </span>
                <span className="font-inter text-xs font-medium text-tokyo-navy/80 mt-2">
                  Phone: {phoneDisplay}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-soft-mist">
              <a
                href="https://maps.google.com/?q=Kachehri+Road+Opposite+Honda+Showroom+Sialkot+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-tokyo-navy px-6 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-tokyo-navy/90 transition font-inter"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
