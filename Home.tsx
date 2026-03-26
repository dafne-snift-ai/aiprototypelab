/* ============================================================
   DESIGN: Glassmorphism + Deep Space — Home Page
   - Hero: full-bleed background image with radial glow, large Syne headline
   - Bento grid: "What a client gets" with glass cards
   - Stats bar: key numbers
   - Process preview: 4 steps with glass cards
   - Social proof: testimonial cards
   - CTA section: gradient background with glow button
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Lightbulb, Puzzle, BarChart3, CheckCircle2, Clock, Users, Zap, Star, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663477419983/d4jUg9o5bhZU4CgBRu8EZK/hero_technical-JJPb8dNEWL8xqD9vD5LATJ.webp";
const PROTOTYPE_VISUAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663477419983/d4jUg9o5bhZU4CgBRu8EZK/prototype_digital-SHGVKRqjsw3hGvNaGMyqvz.webp";
const TEAM_ABSTRACT = "https://d2xsxph8kpxj0f.cloudfront.net/310519663477419983/d4jUg9o5bhZU4CgBRu8EZK/team_digital-dvtJMTjCiYxKafT6uN6uyz.webp";

// Intersection observer hook for scroll animations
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

const deliverables = [
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Idea Clarity",
    description: "Refined use case, target audience, and a crisp value proposition your investors will understand immediately.",
    color: "from-blue-500/20 to-blue-600/10",
    iconColor: "text-blue-400",
    border: "hover:border-blue-500/40",
  },
  {
    icon: <Puzzle className="w-6 h-6" />,
    title: "Working Prototype",
    description: "A clickable, lightweight demo that makes your concept tangible, testable, and easy to explain.",
    color: "from-violet-500/20 to-violet-600/10",
    iconColor: "text-violet-400",
    border: "hover:border-violet-500/40",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Pitch Package",
    description: "Executive-ready storyline, slides, and a next-step roadmap so you walk into any room prepared.",
    color: "from-teal-500/20 to-teal-600/10",
    iconColor: "text-teal-400",
    border: "hover:border-teal-500/40",
  },
];

const stats = [
  { value: "5", unit: "days", label: "Average sprint duration" },
  { value: "40+", unit: "", label: "Prototypes shipped" },
  { value: "95%", unit: "", label: "Client satisfaction" },
  { value: "3x", unit: "", label: "Faster than traditional dev" },
];

const processSteps = [
  { num: "01", title: "Intake the Idea", desc: "We define the audience, problem, inputs, outputs, and what makes your concept better than generic search." },
  { num: "02", title: "Shape the Product Flow", desc: "We map a simple user journey so the concept becomes something visible, testable, and easy to explain." },
  { num: "03", title: "Build the Prototype", desc: "Using AI and rapid prototyping tools, we create a lightweight demo or clickable experience." },
  { num: "04", title: "Package the Pitch", desc: "We turn the concept into a deck, story, and roadmap ready for stakeholders, partners, or investors." },
];

const testimonials = [
  {
    quote: "AIPrototypeLab turned our vague AI idea into a working demo in under a week. We closed our seed round two months later.",
    name: "Sarah Chen",
    title: "Founder, DataFlow AI",
    avatar: "SC",
    stars: 5,
  },
  {
    quote: "The pitch package they delivered was better than anything our internal team had produced in months. Absolutely worth it.",
    name: "Marcus Williams",
    title: "VP Strategy, Nexus Consulting",
    avatar: "MW",
    stars: 5,
  },
  {
    quote: "Fast, professional, and they actually understood our domain. The prototype spoke for itself in every stakeholder meeting.",
    name: "Priya Sharma",
    title: "Product Lead, HealthTech Ventures",
    avatar: "PS",
    stars: 5,
  },
];

export default function Home() {
  const bentoSection = useInView();
  const statsSection = useInView();
  const processSection = useInView();
  const testimonialSection = useInView();
  const ctaSection = useInView();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#050B18", fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050B18]/75 via-[#050B18]/65 to-[#050B18]" />
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]" />

        <div className="relative container mx-auto px-6 max-w-7xl pt-24 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 fade-in-up fade-in-up-delay-1">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-teal-300 text-sm font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Rapid AI Prototyping Studio
                </span>
              </div>

              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6 fade-in-up fade-in-up-delay-2"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                <span className="text-white">Turn your AI idea</span>
                <br />
                <span className="gradient-text">into a prototype</span>
                <br />
                <span className="text-white">in days.</span>
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg fade-in-up fade-in-up-delay-3">
                We help founders, consultants, and business teams move from a rough idea to a tangible prototype, clear user flow, and polished pitch narrative — fast.
              </p>

              <div className="flex flex-wrap gap-4 fade-in-up fade-in-up-delay-4">
                <Link href="/demo">
                  <button className="btn-glow text-white font-semibold px-7 py-3.5 rounded-full text-base flex items-center gap-2">
                    See working demo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
                <Link href="/how-it-works">
                  <button className="glass-card glass-card-hover text-white/80 hover:text-white font-medium px-7 py-3.5 rounded-full text-base border border-white/15 transition-all duration-200">
                    How it works
                  </button>
                </Link>
              </div>

              {/* Trust line */}
              <div className="flex items-center gap-6 mt-10 fade-in-up fade-in-up-delay-5">
                <div className="flex -space-x-2">
                  {["SC", "MW", "PS", "JR"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-[#050B18] flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: `hsl(${220 + i * 30}, 70%, 45%)` }}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="text-white/50 text-sm">
                  Trusted by <span className="text-white font-semibold">40+ founders</span> and business teams
                </p>
              </div>
            </div>

            {/* Right: Prototype visual */}
            <div className="hidden lg:block relative fade-in-up fade-in-up-delay-3">
              <div className="relative">
                {/* Glow behind image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-violet-500/15 to-teal-500/10 rounded-2xl blur-2xl scale-110" />
                <img
                  src={PROTOTYPE_VISUAL}
                  alt="AI Prototype Visual"
                  className="relative rounded-2xl border border-white/10 shadow-2xl shadow-black/50 w-full"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 glass-card px-4 py-3 flex items-center gap-3 shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>5-Day Sprint</p>
                    <p className="text-white/50 text-xs">From idea to prototype</p>
                  </div>
                </div>
                {/* Floating badge 2 */}
                <div className="absolute -top-4 -right-4 glass-card px-4 py-3 flex items-center gap-3 shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>Pitch-Ready</p>
                    <p className="text-white/50 text-xs">Deck + roadmap included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050B18] to-transparent" />
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section className="py-12 border-y border-white/10" ref={statsSection.ref}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`text-center transition-all duration-700 ${statsSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl font-extrabold gradient-text mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {stat.value}<span className="text-2xl">{stat.unit}</span>
                </div>
                <p className="text-white/40 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT A CLIENT GETS (BENTO) ─────────────────────────── */}
      <section className="py-24" ref={bentoSection.ref}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <div
              className={`inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 transition-all duration-700 ${bentoSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">What you receive</span>
            </div>
            <h2
              className={`text-4xl md:text-5xl font-extrabold text-white mb-4 transition-all duration-700 delay-100 ${bentoSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Everything you need to{" "}
              <span className="gradient-text">move fast</span>
            </h2>
            <p
              className={`text-white/50 text-lg max-w-xl mx-auto transition-all duration-700 delay-200 ${bentoSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              Structured, simple, and ready to show. Every sprint delivers three core outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <div
                key={i}
                className={`glass-card glass-card-hover p-8 ${item.border} transition-all duration-700 ${bentoSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 120}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 ${item.iconColor}`}>
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Value props row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {[
              { icon: <Zap className="w-4 h-4 text-blue-400" />, title: "Fast", desc: "A focused sprint instead of months of uncertainty." },
              { icon: <CheckCircle2 className="w-4 h-4 text-violet-400" />, title: "Clear", desc: "Clients leave with something they can explain and show." },
              { icon: <Users className="w-4 h-4 text-teal-400" />, title: "Practical", desc: "Prototype first, then roadmap to a real MVP if needed." },
            ].map((item, i) => (
              <div
                key={i}
                className={`glass-card p-6 flex items-start gap-4 transition-all duration-700 ${bentoSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${560 + i * 100}ms` }}
              >
                <div className="mt-0.5">{item.icon}</div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>{item.title}</h4>
                  <p className="text-white/40 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS PREVIEW ───────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" ref={processSection.ref}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_50%,rgba(139,92,246,0.08),transparent)]" />
        <div className="container mx-auto px-6 max-w-7xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <div
              className={`relative transition-all duration-700 ${processSection.inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 to-blue-500/10 rounded-2xl blur-2xl scale-105" />
              <img
                src={TEAM_ABSTRACT}
                alt="Team collaborating on prototype"
                className="relative rounded-2xl border border-white/10 shadow-2xl shadow-black/50 w-full"
              />
            </div>

            {/* Right: Steps */}
            <div>
              <div
                className={`inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 transition-all duration-700 ${processSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <ChevronRight className="w-4 h-4 text-violet-400" />
                <span className="text-violet-300 text-sm font-medium">Our process</span>
              </div>
              <h2
                className={`text-4xl md:text-5xl font-extrabold text-white mb-4 transition-all duration-700 delay-100 ${processSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                A simple path from{" "}
                <span className="gradient-text">idea to momentum.</span>
              </h2>
              <p
                className={`text-white/50 text-base leading-relaxed mb-10 transition-all duration-700 delay-200 ${processSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                Built for people with strong concepts who need clarity, a tangible prototype, and a way to move fast without building the full product first.
              </p>

              <div className="space-y-4">
                {processSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`glass-card glass-card-hover p-5 flex items-start gap-5 transition-all duration-700 ${processSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                    style={{ transitionDelay: `${300 + i * 100}ms` }}
                  >
                    <span className="step-number text-3xl shrink-0">{step.num}</span>
                    <div>
                      <h4 className="text-white font-bold text-base mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {step.title}
                      </h4>
                      <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`mt-8 transition-all duration-700 delay-700 ${processSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <Link href="/how-it-works">
                  <button className="glass-card glass-card-hover text-white/80 hover:text-white font-medium px-6 py-3 rounded-full text-sm border border-white/15 flex items-center gap-2 transition-all duration-200">
                    See full process
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section className="py-24" ref={testimonialSection.ref}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl md:text-5xl font-extrabold text-white mb-4 transition-all duration-700 ${testimonialSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Trusted by builders
            </h2>
            <p
              className={`text-white/50 text-lg transition-all duration-700 delay-100 ${testimonialSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              What our clients say after their sprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`glass-card glass-card-hover p-8 flex flex-col gap-6 transition-all duration-700 ${testimonialSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 120}ms` }}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: `hsl(${220 + i * 40}, 65%, 45%)` }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>{t.name}</p>
                    <p className="text-white/40 text-xs">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ───────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" ref={ctaSection.ref}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-violet-600/10 to-teal-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(59,130,246,0.12),transparent)]" />
        <div className="container mx-auto px-6 max-w-4xl relative text-center">
          <div
            className={`glass-card p-12 md:p-16 border border-white/15 transition-all duration-700 ${ctaSection.inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          >
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-teal-300 text-sm font-medium">Ready to start?</span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-extrabold text-white mb-6"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Your idea deserves to be{" "}
              <span className="gradient-text">seen and tested.</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Stop waiting for the perfect moment. Start with a sprint and see what your idea looks like when it's real.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/demo">
                <button className="btn-glow pulse-ring text-white font-semibold px-8 py-4 rounded-full text-base flex items-center gap-2">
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
