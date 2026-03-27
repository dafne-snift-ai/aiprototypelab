/* ============================================================
   DESIGN: Vinora — AI Wine Pairing App
   - Standalone client branding (deep red, burgundy, gold)
   ============================================================ */

import { useState } from "react";
import { Sparkles, Wine, ChefHat, DollarSign, Calendar, Layers, TrendingUp, RotateCcw, Star, Grape } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface WinePairing {
  name: string;
  type: string;
  region: string;
  price: string;
  reason: string;
  vibe: string;
  match: number;
  color: string;
  accent: string;
}

const WINE_DATABASE: Record<string, WinePairing[]> = {
  default: [
    {
      name: "Château Margaux 2018",
      type: "Red — Cabernet Sauvignon Blend",
      region: "Bordeaux, France",
      price: "$$$",
      reason: "The structured tannins and dark fruit notes complement rich, savory flavors beautifully.",
      vibe: "Elegant dinner party",
      match: 94,
      color: "from-red-900/40 to-red-800/20",
      accent: "text-red-400",
    },
    {
      name: "Cloudy Bay Sauvignon Blanc",
      type: "White — Sauvignon Blanc",
      region: "Marlborough, New Zealand",
      price: "$$",
      reason: "Bright acidity and citrus notes cut through richness and enhance herbal ingredients.",
      vibe: "Casual & refreshing",
      match: 88,
      color: "from-yellow-900/40 to-yellow-800/20",
      accent: "text-yellow-400",
    },
    {
      name: "Whispering Angel Rosé",
      type: "Rosé — Grenache Blend",
      region: "Provence, France",
      price: "$$",
      reason: "Delicate fruit and mineral finish bridges bold flavors without overpowering them.",
      vibe: "Summer evening",
      match: 82,
      color: "from-pink-900/40 to-pink-800/20",
      accent: "text-pink-400",
    },
  ],
  chicken: [
    {
      name: "Pouilly-Fumé 2021",
      type: "White — Sauvignon Blanc",
      region: "Loire Valley, France",
      price: "$$",
      reason: "Herbaceous notes and bright acidity mirror the lemon and herb profile of roast chicken perfectly.",
      vibe: "Sunday lunch elegance",
      match: 96,
      color: "from-yellow-900/40 to-yellow-800/20",
      accent: "text-yellow-400",
    },
    {
      name: "Burgundy Chardonnay 2020",
      type: "White — Chardonnay",
      region: "Burgundy, France",
      price: "$$$",
      reason: "Subtle oak and creamy texture complement the richness of roasted chicken with herbs.",
      vibe: "Refined dinner",
      match: 91,
      color: "from-amber-900/40 to-amber-800/20",
      accent: "text-amber-400",
    },
    {
      name: "Pinot Noir, Willamette Valley",
      type: "Red — Pinot Noir",
      region: "Oregon, USA",
      price: "$$",
      reason: "Light-bodied with earthy undertones that echo the herbal, savory notes of the dish.",
      vibe: "Cozy & sophisticated",
      match: 85,
      color: "from-red-900/40 to-red-800/20",
      accent: "text-red-400",
    },
  ],
  pasta: [
    {
      name: "Chianti Classico Riserva",
      type: "Red — Sangiovese",
      region: "Tuscany, Italy",
      price: "$$",
      reason: "High acidity and cherry notes are a classic match for tomato-based pasta sauces.",
      vibe: "Italian trattoria",
      match: 97,
      color: "from-red-900/40 to-red-800/20",
      accent: "text-red-400",
    },
    {
      name: "Vermentino di Sardegna",
      type: "White — Vermentino",
      region: "Sardinia, Italy",
      price: "$",
      reason: "Crisp and mineral with a slight bitterness that complements olive oil and garlic pastas.",
      vibe: "Coastal & light",
      match: 88,
      color: "from-green-900/40 to-green-800/20",
      accent: "text-green-400",
    },
    {
      name: "Barbera d'Asti",
      type: "Red — Barbera",
      region: "Piedmont, Italy",
      price: "$",
      reason: "Juicy acidity and low tannins make it incredibly food-friendly with any pasta.",
      vibe: "Everyday Italian",
      match: 83,
      color: "from-purple-900/40 to-purple-800/20",
      accent: "text-purple-400",
    },
  ],
  seafood: [
    {
      name: "Chablis Premier Cru",
      type: "White — Chardonnay",
      region: "Chablis, France",
      price: "$$$",
      reason: "Steely minerality and oyster-shell notes are a textbook match for seafood dishes.",
      vibe: "Fine dining",
      match: 98,
      color: "from-blue-900/40 to-blue-800/20",
      accent: "text-blue-400",
    },
    {
      name: "Albariño, Rías Baixas",
      type: "White — Albariño",
      region: "Galicia, Spain",
      price: "$$",
      reason: "Saline, citrusy character mirrors the ocean flavors in fresh seafood.",
      vibe: "Seaside casual",
      match: 93,
      color: "from-cyan-900/40 to-cyan-800/20",
      accent: "text-cyan-400",
    },
    {
      name: "Muscadet Sèvre et Maine",
      type: "White — Melon de Bourgogne",
      region: "Loire Valley, France",
      price: "$",
      reason: "Light and neutral with a crisp finish that never overpowers delicate seafood.",
      vibe: "Effortless pairing",
      match: 87,
      color: "from-teal-900/40 to-teal-800/20",
      accent: "text-teal-400",
    },
  ],
};

function detectCategory(dish: string, ingredients: string): string {
  const text = (dish + " " + ingredients).toLowerCase();
  if (text.includes("chicken") || text.includes("poultry") || text.includes("herb")) return "chicken";
  if (text.includes("pasta") || text.includes("tomato") || text.includes("spaghetti") || text.includes("linguine")) return "pasta";
  if (text.includes("fish") || text.includes("salmon") || text.includes("shrimp") || text.includes("seafood") || text.includes("lobster")) return "seafood";
  return "default";
}

function detectProfile(dish: string, ingredients: string): string {
  const text = (dish + " " + ingredients).toLowerCase();
  const notes = [];
  if (text.includes("lemon") || text.includes("citrus") || text.includes("lime")) notes.push("bright acidity");
  if (text.includes("herb") || text.includes("thyme") || text.includes("rosemary") || text.includes("basil")) notes.push("herbal notes");
  if (text.includes("garlic") || text.includes("onion")) notes.push("savory aromatics");
  if (text.includes("cream") || text.includes("butter") || text.includes("rich")) notes.push("creamy richness");
  if (text.includes("tomato") || text.includes("red sauce")) notes.push("acidic base");
  if (text.includes("fish") || text.includes("seafood")) notes.push("oceanic minerality");
  if (text.includes("beef") || text.includes("lamb") || text.includes("pork")) notes.push("rich protein");
  return notes.length > 0 ? notes.join(", ") : "balanced, versatile profile";
}

// ── Vinora colour tokens ──────────────────────────────────────
const V = {
  bg:         "#0D0305",
  card:       "rgba(255,255,255,0.04)",
  border:     "rgba(180,120,40,0.2)",
  borderStrong: "rgba(180,120,40,0.4)",
  gold:       "#C9A460",
  goldLight:  "#E8D4A0",
  goldDim:    "rgba(201,164,96,0.6)",
  goldFaint:  "rgba(201,164,96,0.12)",
  burg:       "#8B1A2A",
  burgLight:  "#B22234",
  white50:    "rgba(255,255,255,0.5)",
  white40:    "rgba(255,255,255,0.4)",
  white30:    "rgba(255,255,255,0.3)",
  white20:    "rgba(255,255,255,0.2)",
  white10:    "rgba(255,255,255,0.1)",
  white06:    "rgba(255,255,255,0.06)",
};

export default function Demo() {
  const [dish, setDish] = useState("Spring roast chicken with lemon, herbs, and potatoes");
  const [ingredients, setIngredients] = useState("Roast chicken with lemon, thyme, garlic, olive oil, potatoes, and green beans. The flavor is savory, herby, and bright with light richness.");
  const [budget, setBudget] = useState("Mid-range");
  const [occasion, setOccasion] = useState("Dinner party");
  const [pairings, setPairings] = useState<WinePairing[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState("");
  const [animStep, setAnimStep] = useState(0);

  const handleGenerate = async () => {
    setLoading(true);
    setPairings(null);
    setAnimStep(0);

    const steps = [1, 2, 3];
    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 600));
      setAnimStep(step);
    }

    await new Promise((r) => setTimeout(r, 400));
    const category = detectCategory(dish, ingredients);
    const detectedProfile = detectProfile(dish, ingredients);
    setProfile(detectedProfile);
    setPairings(WINE_DATABASE[category]);
    setLoading(false);
  };

  const handleReset = () => {
    setPairings(null);
    setProfile("");
    setAnimStep(0);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#050B18", fontFamily: "'Outfit', sans-serif" }}>

      {/* ── AIPrototypeLab site navigation ── */}
      <Navbar />

      {/* ── PAGE HEADER — AIPrototypeLab style ───────────────── */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.10),transparent)]" />
        <div className="container mx-auto px-6 max-w-7xl relative">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-5 fade-in-up fade-in-up-delay-1">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">Example Project: Built in a 5-day sprint</span>
          </div>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.05] tracking-tight fade-in-up fade-in-up-delay-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            From idea to working concept{" "}
            <span className="gradient-text">in days... not months.</span>
          </h1>
          <p className="text-white/50 text-base max-w-2xl fade-in-up fade-in-up-delay-3">
            This is how a simple idea becomes something you can actually show. Try the prototype below, then bring yours.
          </p>
        </div>
      </section>

      {/* ── MAIN DEMO ─────────────────────────────────────────── */}
      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-7xl">

          {/* Vinora client brand strip */}
          <div className="flex items-center gap-4 mb-8 p-4 rounded-2xl" style={{
            background: "rgba(139,26,42,0.08)",
            border: `1px solid ${V.border}`,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
              background: `linear-gradient(135deg, ${V.burg}, ${V.gold})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 14px rgba(139,26,42,0.4)`,
            }}>
              <Wine style={{ width: 17, height: 17, color: "#fff" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.95rem", color: "#fff", letterSpacing: "0.08em" }}>VINORA</span>
                <span style={{ fontSize: "0.65rem", color: V.goldDim, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI Sommelier</span>
                <div style={{
                  display: "flex", alignItems: "center", gap: 4,
                  background: "rgba(139,26,42,0.3)", border: `1px solid rgba(139,26,42,0.5)`,
                  borderRadius: "2rem", padding: "2px 8px", marginLeft: 4,
                }}>
                  <Star style={{ width: 9, height: 9, color: V.gold, fill: V.gold }} />
                  <span style={{ fontSize: "0.6rem", color: V.goldLight, fontWeight: 600 }}>Client concept</span>
                </div>
              </div>
              <p style={{ fontSize: "0.75rem", color: V.white30, marginTop: 2 }}>
                This is a live prototype built by AIPrototypeLab — showing what a wine pairing app could look like.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">

            {/* ── Left: Input form ── */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <div style={{
                flex: 1,
                borderRadius: "1rem",
                border: `1px solid ${V.border}`,
                position: "relative",
                overflow: "hidden",
                backgroundImage: "url('/wine-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
              }}>
                {/* Uniform dark overlay — keeps the image visible while form stays readable */}
                <div style={{
                  position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
                  background: "rgba(13,3,5,0.58)",
                }}/>
                {/* Bottom scrim — extra contrast for selects + button */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
                  zIndex: 1, pointerEvents: "none",
                  background: "linear-gradient(to top, rgba(13,3,5,0.75), transparent)",
                }}/>

                {/* Card content — frosted panel over the photo */}
                <div style={{ position: "relative", zIndex: 2, padding: "2rem", display: "flex", flexDirection: "column", height: "100%" }}>
                <h2 className="font-bold text-xl mb-1" style={{ fontFamily: "'Syne', sans-serif", color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
                  Describe your dish
                </h2>
                <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.65)", textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}>
                  Use the sample or enter your own recipe for a personalised recommendation.
                </p>

                <div className="space-y-6" style={{ flex: 1 }}>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
                      <ChefHat className="w-4 h-4 inline mr-2" style={{ color: V.gold }} />
                      Dish name
                    </label>
                    <input
                      type="text"
                      value={dish}
                      onChange={(e) => setDish(e.target.value)}
                      className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none transition-all duration-200"
                      style={{
                        background: "rgba(10,2,4,0.72)",
                        border: `1px solid rgba(180,120,40,0.3)`,
                        backdropFilter: "blur(8px)",
                      }}
                      onFocus={e => (e.target.style.borderColor = V.border)}
                      onBlur={e => (e.target.style.borderColor = V.white10)}
                      placeholder="e.g. Grilled salmon with asparagus"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
                      <Layers className="w-4 h-4 inline mr-2" style={{ color: V.goldDim }} />
                      Recipe or ingredients
                    </label>
                    <textarea
                      value={ingredients}
                      onChange={(e) => setIngredients(e.target.value)}
                      rows={4}
                      className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none transition-all duration-200 resize-none"
                      style={{
                        background: "rgba(10,2,4,0.72)",
                        border: `1px solid rgba(180,120,40,0.3)`,
                        backdropFilter: "blur(8px)",
                      }}
                      onFocus={e => (e.target.style.borderColor = V.border)}
                      onBlur={e => (e.target.style.borderColor = V.white10)}
                      placeholder="Describe the main ingredients and flavor profile..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
                        <DollarSign className="w-4 h-4 inline mr-2" style={{ color: V.gold }} />
                        Budget
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all duration-200"
                        style={{
                          background: V.white06,
                          border: `1px solid ${V.white10}`,
                        }}
                        onFocus={e => (e.target.style.borderColor = V.border)}
                        onBlur={e => (e.target.style.borderColor = V.white10)}
                      >
                        <option value="Budget" style={{ background: "#1a0508" }}>Budget ($)</option>
                        <option value="Mid-range" style={{ background: "#1a0508" }}>Mid-range ($$)</option>
                        <option value="Premium" style={{ background: "#1a0508" }}>Premium ($$$)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
                        <Calendar className="w-4 h-4 inline mr-2" style={{ color: V.goldDim }} />
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all duration-200"
                        style={{
                          background: V.white06,
                          border: `1px solid ${V.white10}`,
                        }}
                        onFocus={e => (e.target.style.borderColor = V.border)}
                        onBlur={e => (e.target.style.borderColor = V.white10)}
                      >
                        <option value="Casual" style={{ background: "#1a0508" }}>Casual</option>
                        <option value="Dinner party" style={{ background: "#1a0508" }}>Dinner party</option>
                        <option value="Date night" style={{ background: "#1a0508" }}>Date night</option>
                        <option value="Business dinner" style={{ background: "#1a0508" }}>Business dinner</option>
                        <option value="Celebration" style={{ background: "#1a0508" }}>Celebration</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* CTA button — pinned to bottom */}
                <button
                  onClick={handleGenerate}
                  disabled={loading || !dish.trim()}
                  className="w-full font-semibold py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  style={{
                    marginTop: "1.5rem",
                    background: `linear-gradient(135deg, ${V.burg}, #6B1520, ${V.burgLight})`,
                    color: "#fff",
                    border: `1px solid rgba(180,50,60,0.4)`,
                    boxShadow: loading ? "none" : `0 0 28px rgba(139,26,42,0.45)`,
                  }}
                  onMouseEnter={e => {
                    if (!loading) (e.currentTarget.style.boxShadow = `0 0 40px rgba(139,26,42,0.65), 0 0 70px rgba(180,50,60,0.2)`);
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget.style.boxShadow = `0 0 28px rgba(139,26,42,0.45)`);
                  }}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "#fff" }} />
                      Consulting the sommelier...
                    </>
                  ) : (
                    <>
                      <Wine className="w-4 h-4" />
                      Find my pairings
                    </>
                  )}
                </button>
                </div>{/* end zIndex wrapper */}
              </div>

              {/* Results */}
              {(loading || pairings) && (
                <div className="space-y-4">
                  {loading && (
                    <div style={{
                      background: V.card,
                      border: `1px solid ${V.border}`,
                      borderRadius: "1rem",
                      padding: "1.5rem",
                    }}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: `${V.goldDim}`, borderTopColor: V.gold }} />
                        <span className="text-sm" style={{ color: V.white40 }}>Vinora is analysing your dish…</span>
                      </div>
                      <div className="space-y-2">
                        {["Reading flavour profile", "Matching wine varieties", "Ranking by compatibility"].map((step, i) => (
                          <div key={i} className={`flex items-center gap-2 text-sm transition-all duration-300`}
                            style={{ color: animStep > i ? V.gold : V.white20 }}>
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: animStep > i ? V.gold : V.white20 }} />
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {pairings && pairings.map((wine, i) => (
                    <div
                      key={i}
                      className={`glass-card-hover p-6 bg-gradient-to-br ${wine.color} fade-in-up`}
                      style={{
                        animationDelay: `${i * 150}ms`,
                        background: undefined,
                        border: `1px solid ${V.border}`,
                        borderRadius: "1rem",
                        backdropFilter: "blur(16px)",
                      }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <Wine className={`w-5 h-5 ${wine.accent} shrink-0`} />
                          <div>
                            <h3 className="text-white font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>
                              {wine.name}
                            </h3>
                            <p className="text-xs" style={{ color: V.white40 }}>{wine.type} · {wine.region}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className={`text-2xl font-extrabold ${wine.accent}`} style={{ fontFamily: "'Syne', sans-serif" }}>
                            {wine.match}%
                          </div>
                          <p className="text-xs" style={{ color: V.white30 }}>match</p>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed mb-3" style={{ color: V.white50 }}>{wine.reason}</p>
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 text-xs rounded-lg" style={{ background: V.white06, border: `1px solid ${V.white10}`, color: V.white40 }}>
                          {wine.vibe}
                        </span>
                        <span className={`text-sm font-bold ${wine.accent}`}>{wine.price}</span>
                      </div>
                      <div className="mt-4 h-1 rounded-full overflow-hidden" style={{ background: V.white10 }}>
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${wine.color.replace("/40", "").replace("/20", "")} transition-all duration-1000`}
                          style={{ width: `${wine.match}%` }}
                        />
                      </div>
                    </div>
                  ))}

                  {pairings && (
                    <button
                      onClick={handleReset}
                      className="w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200"
                      style={{
                        background: "rgba(10,2,4,0.72)",
                        border: `1px solid rgba(180,120,40,0.3)`,
                        backdropFilter: "blur(8px)",
                        color: V.white40,
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color = "#fff";
                        e.currentTarget.style.borderColor = V.border;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color = V.white40;
                        e.currentTarget.style.borderColor = V.white10;
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                      Try another dish
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* ── Right: Sommelier context ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div style={{
                flex: 1,
                background: V.card,
                backdropFilter: "blur(16px)",
                border: `1px solid ${V.border}`,
                borderRadius: "1rem",
                padding: "2rem",
              }}>
                <div className="flex items-center gap-2 mb-2">
                  <Grape className="w-5 h-5" style={{ color: V.gold }} />
                  <h2 className="text-white font-bold text-lg" style={{ fontFamily: "'Syne', sans-serif" }}>
                    Sommelier Notes
                  </h2>
                </div>
                <p className="text-sm mb-8" style={{ color: V.white30 }}>
                  How Vinora reads your dish and translates it into wine knowledge.
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif", color: V.white30 }}>
                      Detected profile
                    </p>
                    <p className="text-sm" style={{ color: profile ? V.gold : V.white30 }}>
                      {profile || "Vinora analyses richness, acidity, spice level, and protein weight to understand the dish's structure before making recommendations."}
                    </p>
                  </div>

                  <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${V.border}, transparent)` }} />

                  <div>
                    <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif", color: V.white30 }}>
                      Your pairings
                    </p>
                    <p className="text-sm" style={{ color: V.white40 }}>
                      Three wines ranked by compatibility — each with a tasting reason, mood, and price tier.
                    </p>
                  </div>

                  <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${V.border}, transparent)` }} />

                  <div>
                    <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif", color: V.white30 }}>
                      Coming in Vinora Pro
                    </p>
                    <p className="text-sm" style={{ color: V.white40 }}>
                      Shop links, saved favourites, cellar tracking, photo upload, and cuisine filters.
                    </p>
                  </div>

                  <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${V.border}, transparent)` }} />

                  <div>
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ fontFamily: "'Syne', sans-serif", color: V.white30 }}>
                      Engine features
                    </p>
                    <div className="space-y-2">
                      {[
                        "Flavour profile detection",
                        "Wine category matching",
                        "Compatibility scoring",
                        "Mood & vibe classification",
                        "Budget-aware filtering",
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs" style={{ color: V.white40 }}>
                          <TrendingUp className="w-3 h-3 shrink-0" style={{ color: V.goldDim }} />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bring Your Idea — second row, aligned to right column */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-6">
            <div className="lg:col-span-3" />
            <div className="lg:col-span-2">
              <div className="glass-card p-6" style={{ border: "1px solid rgba(59,130,246,0.25)", background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.05))" }}>
                <p className="text-white font-semibold text-sm mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Have an idea like this?
                </p>
                <p className="text-white/50 text-xs leading-relaxed mb-4">
                  In a focused 5-day sprint, we turn your concept into a working prototype, a clear product experience, and something you can test, pitch, and move forward with.
                </p>
                <a
                  href="mailto:hello@aiprototypelab.com"
                  className="btn-glow text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-2 w-full justify-center"
                >
                  Bring Your Idea →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
