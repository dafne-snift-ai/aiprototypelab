/* ============================================================
   DESIGN: Glassmorphism + Deep Space — Demo Page
   - Interactive AI Wine Pairing prototype
   - Shows "how the prototype thinks" panel
   - Simulated AI response with streaming effect
   ============================================================ */

import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Wine, ChefHat, DollarSign, Calendar, Brain, Layers, TrendingUp, RotateCcw } from "lucide-react";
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

    // Simulate AI thinking steps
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
      <Navbar />

      {/* ── PAGE HEADER ───────────────────────────────────────── */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.10),transparent)]" />
        <div className="container mx-auto px-6 max-w-7xl relative">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 fade-in-up fade-in-up-delay-1">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">Working example prototype</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight fade-in-up fade-in-up-delay-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            AI Wine Pairing{" "}
            <span className="gradient-text">Assistant</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl fade-in-up fade-in-up-delay-3">
            Example concept: a user enters a recipe and gets three wine options with pairing logic and mood. This shows how AIPrototypeLab can turn an idea into something visible — fast.
          </p>
        </div>
      </section>

      {/* ── MAIN DEMO ─────────────────────────────────────────── */}
      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Input form */}
            <div className="lg:col-span-3 space-y-6">
              <div className="glass-card p-8">
                <h2 className="text-white font-bold text-xl mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Try the concept
                </h2>
                <p className="text-white/40 text-sm mb-8">Use the sample or replace it with another dish.</p>

                <div className="space-y-6">
                  {/* Dish name */}
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      <ChefHat className="w-4 h-4 inline mr-2 text-blue-400" />
                      Dish name
                    </label>
                    <input
                      type="text"
                      value={dish}
                      onChange={(e) => setDish(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all duration-200"
                      placeholder="e.g. Grilled salmon with asparagus"
                    />
                  </div>

                  {/* Ingredients */}
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      <Layers className="w-4 h-4 inline mr-2 text-violet-400" />
                      Recipe or ingredients
                    </label>
                    <textarea
                      value={ingredients}
                      onChange={(e) => setIngredients(e.target.value)}
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all duration-200 resize-none"
                      placeholder="Describe the main ingredients and flavor profile..."
                    />
                  </div>

                  {/* Budget + Occasion */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <DollarSign className="w-4 h-4 inline mr-2 text-teal-400" />
                        Budget
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-teal-500/50 transition-all duration-200"
                      >
                        <option value="Budget" className="bg-[#0d1b3e]">Budget ($)</option>
                        <option value="Mid-range" className="bg-[#0d1b3e]">Mid-range ($$)</option>
                        <option value="Premium" className="bg-[#0d1b3e]">Premium ($$$)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <Calendar className="w-4 h-4 inline mr-2 text-orange-400" />
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 transition-all duration-200"
                      >
                        <option value="Casual" className="bg-[#0d1b3e]">Casual</option>
                        <option value="Dinner party" className="bg-[#0d1b3e]">Dinner party</option>
                        <option value="Date night" className="bg-[#0d1b3e]">Date night</option>
                        <option value="Business dinner" className="bg-[#0d1b3e]">Business dinner</option>
                        <option value="Celebration" className="bg-[#0d1b3e]">Celebration</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={loading || !dish.trim()}
                    className="btn-glow w-full text-white font-semibold py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing pairings...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate pairings
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Results */}
              {(loading || pairings) && (
                <div className="space-y-4">
                  {loading && (
                    <div className="glass-card p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-4 h-4 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
                        <span className="text-white/60 text-sm">AI is analyzing your dish...</span>
                      </div>
                      <div className="space-y-2">
                        {["Detecting flavor profile", "Matching wine varieties", "Ranking by compatibility"].map((step, i) => (
                          <div key={i} className={`flex items-center gap-2 text-sm transition-all duration-300 ${animStep > i ? "text-teal-400" : "text-white/20"}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${animStep > i ? "bg-teal-400" : "bg-white/20"}`} />
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {pairings && pairings.map((wine, i) => (
                    <div
                      key={i}
                      className={`glass-card glass-card-hover p-6 bg-gradient-to-br ${wine.color} border border-white/10 fade-in-up`}
                      style={{ animationDelay: `${i * 150}ms` }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <Wine className={`w-5 h-5 ${wine.accent} shrink-0`} />
                          <div>
                            <h3 className="text-white font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>
                              {wine.name}
                            </h3>
                            <p className="text-white/50 text-xs">{wine.type} · {wine.region}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className={`text-2xl font-extrabold ${wine.accent}`} style={{ fontFamily: "'Syne', sans-serif" }}>
                            {wine.match}%
                          </div>
                          <p className="text-white/30 text-xs">match</p>
                        </div>
                      </div>
                      <p className="text-white/60 text-sm leading-relaxed mb-3">{wine.reason}</p>
                      <div className="flex items-center justify-between">
                        <span className="glass-card px-3 py-1 text-xs text-white/50">{wine.vibe}</span>
                        <span className={`text-sm font-bold ${wine.accent}`}>{wine.price}</span>
                      </div>
                      {/* Match bar */}
                      <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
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
                      className="glass-card glass-card-hover w-full py-3 rounded-xl text-white/50 hover:text-white text-sm flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset and try another dish
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Right: How the prototype thinks */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card p-8 sticky top-24">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-5 h-5 text-violet-400" />
                  <h2 className="text-white font-bold text-lg" style={{ fontFamily: "'Syne', sans-serif" }}>
                    How the prototype thinks
                  </h2>
                </div>
                <p className="text-white/40 text-sm mb-8">This is the logic layer you would explain in the pitch.</p>

                <div className="space-y-6">
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Detected profile
                    </p>
                    <p className={`text-sm ${profile ? "text-teal-300" : "text-white/20"}`}>
                      {profile || "Waiting for input..."}
                    </p>
                  </div>

                  <div className="gradient-divider" />

                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Client-facing output
                    </p>
                    <p className="text-white/50 text-sm">Three pairing options, each with a reason and a vibe.</p>
                  </div>

                  <div className="gradient-divider" />

                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Expansion path
                    </p>
                    <p className="text-white/50 text-sm">Next version could add wine shops, affiliate links, saved favorites, photo upload, or cuisine filters.</p>
                  </div>

                  <div className="gradient-divider" />

                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                      What AIPrototypeLab built
                    </p>
                    <div className="space-y-2">
                      {[
                        "Flavor profile detection",
                        "Wine category matching",
                        "Compatibility scoring",
                        "Vibe classification",
                        "Budget filtering",
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-white/40">
                          <TrendingUp className="w-3 h-3 text-blue-400 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA card */}
              <div className="glass-card p-6 border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-violet-500/5">
                <p className="text-white font-semibold text-sm mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Have an idea like this?
                </p>
                <p className="text-white/50 text-xs mb-4 leading-relaxed">
                  We can build your concept into a working prototype and pitch package in 5 days.
                </p>
                <Link href="/how-it-works">
                  <button className="btn-glow text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-2 w-full justify-center">
                    See how it works
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
