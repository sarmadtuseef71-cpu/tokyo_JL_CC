import { ClipboardList, UserCheck, Route, School, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Submit Information",
      description: "Fill out the online student inquiry form with your basic educational background and goals.",
      icon: ClipboardList,
    },
    {
      step: "02",
      title: "Initial Assessment",
      description: "Our counseling team reviews your inquiry to assess your current language level and class timing options.",
      icon: UserCheck,
    },
    {
      step: "03",
      title: "Choose a Course / Pathway",
      description: "Select the Japanese course or guidance pathway aligned with your objectives (JLPT, Conversation, or Business).",
      icon: Route,
    },
    {
      step: "04",
      title: "Begin Physical Classes in Sialkot",
      description: "Join on-campus physical classes at our institute located on Kachehri Road, Sialkot.",
      icon: School,
    },
    {
      step: "05",
      title: "Receive Further Study Guidance",
      description: "Eligible students receive step-by-step consultancy, admission support, and pre-departure guidance for Japan.",
      icon: GraduationCap,
    },
  ];

  return (
    <section id="how-it-works" className="bg-soft-mist py-16 lg:py-24 border-b border-soft-mist/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-montserrat text-xs sm:text-sm font-semibold tracking-wider text-heritage-gold uppercase">
              Step-by-Step Journey
            </span>
            <h2 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-tokyo-navy tracking-tight">
              How It Works
            </h2>
            <p className="mt-4 font-inter text-base sm:text-lg text-tokyo-navy/70 leading-relaxed">
              A clear, transparent process from your first inquiry to physical classroom learning and study-in-Japan advisement.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 lg:mt-16 relative">
          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.step} variant="stagger" delay={index * 100} className="h-full">
                  <div className="relative rounded-2xl bg-white p-6 shadow-xs border border-tokyo-navy/5 flex flex-col justify-between hover:border-japan-red/40 hover:shadow-md transition-all duration-200 h-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-montserrat font-extrabold text-2xl text-japan-red">
                          {item.step}
                        </span>
                        <div className="p-2.5 rounded-xl bg-soft-mist text-tokyo-navy">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="mt-4 font-montserrat font-bold text-base text-tokyo-navy leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2 font-inter text-xs sm:text-sm text-tokyo-navy/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-tokyo-navy/30">
                        &rarr;
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-12 rounded-2xl bg-tokyo-navy p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="font-montserrat font-bold text-xl sm:text-2xl text-white">
              Ready to start your journey?
            </h3>
            <p className="mt-1 font-inter text-sm text-white/80">
              Applications are welcome from students across all cities in Pakistan for physical classes in Sialkot.
            </p>
          </div>
          <a
            href="#apply"
            className="shrink-0 rounded-xl bg-japan-red px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-japan-red/90 transition font-inter"
          >
            Fill Application Form
          </a>
        </div>
      </div>
    </section>
  );
}
