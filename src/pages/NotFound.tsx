import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#050B18", fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="text-center px-6">
        <p className="text-white/30 text-sm uppercase tracking-widest mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
          404
        </p>
        <h1 className="text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
          Page not found
        </h1>
        <p className="text-white/50 text-lg mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link href="/">
          <button className="btn-glow text-white font-semibold px-7 py-3.5 rounded-full text-base flex items-center gap-2 mx-auto">
            Back to home
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}
