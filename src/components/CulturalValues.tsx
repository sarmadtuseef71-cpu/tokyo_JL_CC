import { ShieldCheck, Clock, Sparkles, Users, Flame, HeartHandshake, TrendingUp } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CulturalValues() {
  const values = [
    {
      kanji: "礼儀",
      romaji: "Reigi",
      title: "Respect & Politeness",
      description: "Learning how to express genuine respect through language registers, bowings, and thoughtful consideration for others.",
      icon: HeartHandshake,
    },
    {
      kanji: "時間",
      romaji: "Jikan",
      title: "Discipline & Punctuality",
      description: "Developing the mindset of arriving early, respecting schedules, and maintaining strict personal discipline.",
      icon: Clock,
    },
    {
      kanji: "清潔",
      romaji: "Seiketsu",
      title: "Cleanliness & Responsibility",
      description: "Practicing environment upkeep, personal accountability, and taking pride in one's personal and shared spaces.",
      icon: Sparkles,
    },
    {
      kanji: "協力",
      romaji: "Kyōryoku",
      title: "Teamwork & Cooperation",
      description: "Fostering group harmony, mutual support, and effective collaboration with peers and community members.",
      icon: Users,
    },
    {
      kanji: "我慢",
      romaji: "Gaman",
      title: "Patience & Perseverance",
      description: "Building resilience to overcome challenges, maintain composure under pressure, and achieve long-term goals.",
      icon: Flame,
    },
    {
      kanji: "作法",
      romaji: "Sahō",
      title: "Manners & Etiquette",
      description: "Understanding traditional and modern Japanese social protocols, dining etiquette, and everyday classroom manners.",
      icon: ShieldCheck,
    },
    {
      kanji: "改善",
      romaji: "Kaizen",
      title: "Continuous Improvement",
      description: "Embracing the philosophy of making small, steady daily enhancements in language mastery, character, and skills.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="values" className="bg-white py-16 lg:py-24 border-b border-soft-mist">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-montserrat text-xs sm:text-sm font-semibold tracking-wider text-heritage-gold uppercase">
              Character &amp; Conduct
            </span>
            <h2 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-tokyo-navy tracking-tight">
              Japanese Cultural Values
            </h2>
            <p className="mt-4 font-inter text-base sm:text-lg text-tokyo-navy/70 leading-relaxed">
              At Tokyo Japanese Language &amp; Culture Institute, we don’t just teach vocabulary—we instill the core mindsets and values that are essential to thriving in Japan.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, idx) => {
            const Icon = item.icon;
            const isFullWidth = idx === values.length - 1;

            return (
              <ScrollReveal
                key={item.title}
                variant="stagger"
                delay={idx * 80}
                className={isFullWidth ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <div className="rounded-2xl border border-soft-mist bg-soft-mist/30 p-6 hover:bg-white hover:shadow-md hover:border-heritage-gold/40 transition-all duration-200 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-tokyo-navy/5 text-tokyo-navy">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-right">
                        <span className="font-montserrat font-extrabold text-xl text-heritage-gold">
                          {item.kanji}
                        </span>
                        <span className="block font-inter text-xs text-tokyo-navy/50 font-medium">
                          {item.romaji}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-montserrat font-bold text-lg text-tokyo-navy">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-inter text-sm text-tokyo-navy/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-soft-mist/80 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-japan-red" />
                    <span className="font-inter text-xs font-medium text-tokyo-navy/60">
                      Core Student Value
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
