import WhatsAppIcon from "./WhatsAppIcon";

export default function StickyWhatsApp() {
  const envNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "92336607116";
  let rawNumber = envNum.replace(/\D/g, "");
  if (rawNumber.startsWith("0")) {
    rawNumber = "92" + rawNumber.slice(1);
  }
  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello! I would like to inquire about Japanese language courses and study guidance.")}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quick WhatsApp Inquiry"
        className="group flex items-center gap-3 rounded-full bg-emerald-600 p-3.5 sm:px-5 sm:py-3 text-white shadow-lg hover:bg-emerald-700 hover:shadow-xl transition-all duration-200 font-inter focus:outline-none focus:ring-4 focus:ring-emerald-300"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0 fill-current" />
        <span className="hidden sm:inline-block font-semibold text-sm tracking-wide">
          WhatsApp Inquiry
        </span>
      </a>
    </div>
  );
}
