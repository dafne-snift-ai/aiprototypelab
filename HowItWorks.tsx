/* ============================================================
   DESIGN: Glassmorphism + Deep Space — How It Works Page
   - Full process breakdown with numbered steps
   - Deliverables checklist
   - Timeline visual
   - FAQ accordion
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight, CheckCircle2, Clock, Lightbulb, Puzzle, BarChart3,
  ChevronDown, ChevronUp, Target, Map, Hammer, Package
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PROCESS_VISUAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663477419983/d4jUg9o5bhZU4CgBRu8EZK/pitch_digital-25B8bg7S54MSzVCpjLgDbR.webp";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const steps = [
  {
    num: "01",
    icon: <Target className="w-7 h-7" />,
    title: "Intake the Idea",
    subtitle: "Day 1",
    description:
      "We start with a structured intake session where we define the audience, problem, inputs, outputs, and what makes your concept better than generic search. This becomes the foundation for everything that follows.",
    deliverables: ["Problem statement document", "Target audience profile", "Core value proposition", "Feature priority list"],
    color: "from-blue-500 to-blue-600",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    num: "02",
    icon: <Map className="w-7 h-7" />,
    title: "Shape the Product Flow",
    subtitle: "Day 2",
    description:
      "We map a simple user journey so the concept becomes something visible, testable, and easy to explain. This is where abstract ideas become concrete screens and interactions.",
    deliverables: ["User journey map", "Screen-by-screen wireframes", "Interaction logic diagram", "Recommended tool stack"],
    color: "from-violet-500 to-violet-600",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    num: "03",
    icon: <Hammer className="w-7 h-7" />,
    title: "Build the Prototype",
    subtitle: "Days 3–4",
    description:
      "Using AI and rapid prototyping tools, we create a lightweight demo or clickable experience. This is not a full product — it's a focused, high-fidelity representation of the core concept.",
    deliverables: ["Clickable prototype or live demo", "Core AI logic implemented", "Responsive UI", "Test scenarios documented"],
    color: "from-teal-500 to-teal-600",
    glow: "rgba(20,184,166,0.2)",
  },
  {
    num: "04",
    icon: <Package className="w-7 h-7" />,
    title: "Package the Pitch",
    subtitle: "Day 5",
    description:
      "We turn the concept into a deck, story, and roadmap so it is ready for stakeholders, partners, or investors. You walk out with everything you need to get buy-in.",
    deliverables: ["Executive pitch deck", "Product narrative document", "MVP roadmap", "Next-step recommendations"],
    color: "from-orange-500 to-pink-500",
    glow: "rgba(249,115,22,0.2)",
  },
];

const faqs = [
  {
    q: "Who is AIPrototypeLab for?",
    a: "We work with founders with a new AI product idea, consultants who need to validate a concept for a client, business teams exploring AI-powered internal tools, and anyone who needs to show something real before committing to full development.",
  },
  {
    q: "What do I need to bring to the sprint?",
    a: "Just your idea and context. We'll guide you through a structured intake to extract everything we need. The more you know about your target user and the problem you're solving, the faster we move.",
  },
  {
    q: "Is the prototype production-ready?",
    a: "No — and intentionally so. The prototype is designed to validate your concept, gather feedback, and support pitching. It is not a full product. After the sprint, we provide a roadmap for building the real MVP if you choose to proceed.",
  },
  {
    q: "How much does a sprint cost?",
    a: "Sprint pricing depends on scope and complexity. We offer a free 30-minute discovery call to scope your project and provide a transparent quote. Most sprints fall in the $2,500–$8,000 range.",
  },
  {
    q: "Can you work with any AI idea?",
    a: "We specialize in AI-powered product concepts — chatbots, recommendation engines, data summarization tools, workflow automation, and more. If you're unsure whether your idea qualifies, book a discovery call and we'll tell you honestly.",
  },
];

export default function HowItWorks() {
  const stepsSection = useInView(0.05);
  const delivSection = useInView();
  const faqSection = useInView();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#050B18", fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* ── PAGE HEADER ───────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(139,92,246,0.12),transparent)]" />
        <div className="container mx-auto px-6 max-w-7xl relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 fade-in-up fade-in-up-delay-1">
              <Clock className="w-4 h-4 text-violet-400" />
              <span className="text-violet-300 text-sm font-medium">How it works</span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight fade-in-up fade-in-up-delay-2"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              A simple path from{" "}
              <span className="gradient-text">idea to momentum.</span>
            </h1>
            <p className="text-white/50 text-lg leading-relaxed max-w-xl fade-in-up fade-in-up-delay-3">
              AIPrototypeLab is built for people with strong concepts who need clarity, a tangible prototype, and a way to move fast without building the full product first.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROCESS VISUAL ────────────────────────────────────── */}
      <section className="pb-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <img src={PROCESS_VISUAL} alt="Process visualization" className="w-full h-64 md:h-80 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/80 via-transparent to-[#050B18]/80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>The journey</p>
                <p className="text-white text-2xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Rough idea → Working prototype → Pitch-ready concept
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STEP-BY-STEP ──────────────────────────────────────── */}
      <section className="py-16" ref={stepsSection.ref}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`glass-card glass-card-hover p-8 md:p-10 transition-all duration-700 ${stepsSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  {/* Step header */}
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}
                        style={{ boxShadow: `0 8px 24px ${step.glow}` }}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <p className="text-white/30 text-xs font-mono uppercase tracking-widest">{step.subtitle}</p>
                        <span className="step-number text-4xl">{step.num}</span>
                      </div>
                    </div>
                    <h3 className="text-white text-2xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div>
                    <p className="text-white/50 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Deliverables
                    </p>
                    <ul className="space-y-2">
                      {step.deliverables.map((d, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL DELIVERABLES ─────────────────────────────────── */}
      <section className="py-24" ref={delivSection.ref}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2
                className={`text-4xl md:text-5xl font-extrabold text-white mb-6 transition-all duration-700 ${delivSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Everything included in{" "}
                <span className="gradient-text">one sprint.</span>
              </h2>
              <p
                className={`text-white/50 text-lg leading-relaxed transition-all duration-700 delay-100 ${delivSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                No hidden extras. No scope creep. Every sprint delivers a complete, usable set of outputs.
              </p>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 delay-200 ${delivSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              {[
                { icon: <Lightbulb className="w-5 h-5 text-blue-400" />, label: "Refined use case" },
                { icon: <Puzzle className="w-5 h-5 text-violet-400" />, label: "Prototype or demo" },
                { icon: <BarChart3 className="w-5 h-5 text-teal-400" />, label: "Pitch-ready deck" },
                { icon: <Target className="w-5 h-5 text-orange-400" />, label: "Feature priorities" },
                { icon: <Map className="w-5 h-5 text-pink-400" />, label: "Recommended tool stack" },
                { icon: <Package className="w-5 h-5 text-yellow-400" />, label: "MVP roadmap" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="glass-card p-4 flex items-center gap-3"
                  style={{ transitionDelay: `${300 + i * 80}ms` }}
                >
                  {item.icon}
                  <span className="text-white/70 text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="py-24" ref={faqSection.ref}>
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl font-extrabold text-white mb-4 transition-all duration-700 ${faqSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Common questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`glass-card overflow-hidden transition-all duration-700 ${faqSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-white font-semibold text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {faq.q}
                  </span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-white/40 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <div className="gradient-divider mb-4" />
                    <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="glass-card p-12 border border-white/15">
            <h2 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
              Ready to run your sprint?
            </h2>
            <p className="text-white/50 text-lg mb-8">
              See the process in action with our live demo, or book a discovery call.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/demo">
                <button className="btn-glow text-white font-semibold px-8 py-4 rounded-full text-base flex items-center gap-2">
                  Try the live demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a href="mailto:hello@aiprototypelab.com">
                <button className="glass-card glass-card-hover text-white/80 hover:text-white font-medium px-8 py-4 rounded-full text-base border border-white/15 transition-all duration-200">
                  Book a discovery call
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
