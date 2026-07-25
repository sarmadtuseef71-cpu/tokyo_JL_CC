import { BookOpen, Award, MessageSquare, Heart, Briefcase, Compass, Check } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function WhatWeOffer() {
  const services = [
    {
      icon: BookOpen,
      title: "Japanese Language Courses",
      subtitle: "Beginner to Advanced",
      description: "Structured physical classes covering Hiragana, Katakana, Kanji, vocabulary, and sentence structures customized for all learning levels.",
      features: ["Hiragana & Katakana mastery", "Kanji & Vocabulary building", "Structured progressive curriculum"],
    },
    {
      icon: Award,
      title: "JLPT Preparation",
      subtitle: "Exam Readiness",
      description: "Targeted training for the Japanese-Language Proficiency Test with exam strategies, practice drills, and mock test evaluations.",
      features: ["JLPT N5 to N1 preparation", "Exam pattern analysis", "Past paper practice"],
    },
    {
      icon: MessageSquare,
      title: "Japanese Conversation",
      subtitle: "Practical Communication",
      description: "Interactive oral practice sessions designed to build confidence in real-world Japanese speaking, listening, and expression.",
      features: ["Natural speaking practice", "Listening comprehension", "Daily scenario roleplays"],
    },
    {
      icon: Heart,
      title: "Japanese Culture & Values",
      subtitle: "Mindset & Ethics",
      description: "Immersive learning on Japanese societal principles, workplace respect, punctuality, responsibility, and cultural etiquette.",
      features: ["Etiquette & manners", "Cultural principles", "Social expectations"],
    },
    {
      icon: Briefcase,
      title: "Business Japanese",
      subtitle: "Professional Conduct",
      description: "Specialized language training focused on corporate communication, business greetings (Keigo), professional emails, and interview etiquette.",
      features: ["Keigo (Honorific speech)", "Business email writing", "Interview performance"],
    },
    {
      icon: Compass,
      title: "Study-in-Japan Guidance",
      subtitle: "Educational Consultancy",
      description: "Step-by-step guidance for students aspiring to study in Japan, including admission support, documentation assistance, and pre-departure briefings.",
      features: ["Admission process support", "Documentation guidance", "Pre-departure preparation"],
    },
  ];

  return (
    <section id="offerings" className="bg-soft-mist py-16 lg:py-24 border-b border-soft-mist/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-montserrat text-xs sm:text-sm font-semibold tracking-wider text-heritage-gold uppercase">
              Our Core Services
            </span>
            <h2 className="mt-2 font-montserrat text-3xl sm:text-4xl font-extrabold text-tokyo-navy tracking-tight">
              What We Offer
            </h2>
            <p className="mt-4 font-inter text-base sm:text-lg text-tokyo-navy/70 leading-relaxed">
              We provide comprehensive Japanese language education, cultural immersion, and authentic guidance for students looking to shape their future in Japan.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} variant="stagger" delay={index * 100} className="h-full">
                <div className="group relative rounded-2xl bg-white p-8 shadow-xs border border-tokyo-navy/5 hover:border-heritage-gold/50 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full">
                  <div>
                    <div className="inline-flex items-center justify-center p-3.5 rounded-xl bg-soft-mist text-tokyo-navy group-hover:bg-tokyo-navy group-hover:text-white transition-colors duration-200">
                      <Icon className="h-6 w-6" />
                    </div>

                  <span className="block mt-4 font-inter text-xs font-semibold text-heritage-gold uppercase tracking-wider">
                    {service.subtitle}
                  </span>

                  <h3 className="mt-1 font-montserrat text-xl font-bold text-tokyo-navy group-hover:text-japan-red transition-colors duration-150">
                    {service.title}
                  </h3>

                  <p className="mt-3 font-inter text-sm text-tokyo-navy/70 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-soft-mist pt-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 font-inter text-xs font-medium text-tokyo-navy/80">
                        <Check className="h-3.5 w-3.5 text-japan-red shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-soft-mist">
                  <a
                    href="#apply"
                    className="inline-flex items-center font-inter text-xs font-semibold text-tokyo-navy hover:text-japan-red transition-colors"
                  >
                    Inquire for this course &rarr;
                  </a>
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
