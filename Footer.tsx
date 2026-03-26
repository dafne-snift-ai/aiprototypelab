/* ============================================================
   DESIGN: Glassmorphism + Deep Space — Footer
   ============================================================ */

import { Link } from "wouter";
import { Zap, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030810]">
      <div className="container mx-auto px-6 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                <span className="gradient-text">AIPrototype</span>
                <span className="text-white">Lab</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "'Outfit', sans-serif" }}>
              We turn rough AI ideas into working prototypes and pitch-ready concepts — in days, not months.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-white hover:border-blue-500/40 transition-all duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-white hover:border-blue-500/40 transition-all duration-200">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-white hover:border-blue-500/40 transition-all duration-200">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "'Syne', sans-serif" }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "How It Works", href: "/how-it-works" },
                { label: "Demo", href: "/demo" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-white/50 hover:text-white text-sm transition-colors duration-200" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "'Syne', sans-serif" }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@aiprototypelab.com" className="text-white/50 hover:text-white text-sm transition-colors duration-200" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  hello@aiprototypelab.com
                </a>
              </li>
              <li>
                <span className="text-white/50 text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Available for new projects
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 text-sm text-teal-400" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  Accepting clients
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="gradient-divider mt-12 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
            © 2026 AIPrototypeLab. All rights reserved.
          </p>
          <p className="text-white/30 text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Built with speed. Shipped with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
