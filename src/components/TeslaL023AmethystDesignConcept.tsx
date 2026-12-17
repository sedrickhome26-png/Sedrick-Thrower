/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Zap,
  Cpu,
  Layers,
  Eye,
  Sliders,
  Maximize2,
  Wind,
  Compass,
  Activity,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Sun,
  Palette,
  Atom,
  Box,
  Radio,
  Gauge
} from "lucide-react";

type DesignSection = "EXTERIOR_AERO" | "INTERIOR_COCKPIT" | "HOLOGRAPHIC_UI" | "QUANTUM_ZPE";

export default function TeslaL023AmethystDesignConcept() {
  const [activeSection, setActiveSection] = useState<DesignSection>("EXTERIOR_AERO");
  const [refractionAngle, setRefractionAngle] = useState<number>(48);
  const [lightMode, setLightMode] = useState<"SOLAR_NOON" | "NEON_DUSK" | "QUANTUM_VOID">("NEON_DUSK");
  const [activeFacet, setActiveFacet] = useState<number>(0);

  // Amethyst Color Palette Values
  const palette = [
    { name: "Deep Imperial Violet", hex: "#3B0764", role: "Primary Exoskeleton Shading & Shadow Accents" },
    { name: "Royal Amethyst Core", hex: "#7E22CE", role: "Mid-Tone Refractive Facets & Aero Canards" },
    { name: "Electric Lilac Crystal", hex: "#C084FC", role: "Specular Highlights & Glass Canopy Sheen" },
    { name: "Quantum UV Pulse", hex: "#A855F7", role: "ZPE Vector Lines & Photonic Optical Buses" },
    { name: "Casimir Cyan Resonance", hex: "#06B6D4", role: "Zero-Point Energy Core Ionization & UI Accents" },
    { name: "Quartz Prismatic White", hex: "#F8FAFC", role: "Direct Solar Glint & Holographic HUD Waveguides" }
  ];

  // Facet Highlights for Interactive Viewer
  const facets = [
    {
      title: "Trigonal Crystalline Prow",
      category: "Exterior Aerodynamics",
      desc: "Forward nose cone sculpted into a hexagonal point inspired by raw amethyst crystal termination. Divides headwind into three laminar vortices, dropping drag coefficient to Cd 0.178.",
      spec: "Drag Coeff: 0.178 Cd • Downforce: 680 kg at 160 mph",
      highlight: "Boundary Layer Vacuum Conduits"
    },
    {
      title: "Electrochromic Quartz Canopy",
      category: "Exterior & Solar",
      desc: "Seamless single-piece crystalline silica canopy with embedded gallium-arsenide micro-prisms. Shifts transparency from 0.02% dark violet in intense sunlight to 99.4% optical clarity at night.",
      spec: "Solar Absorption: 4.8 kW • UV Block: 99.98% • Weight: -35% vs glass",
      highlight: "Gallium-Arsenide Photovoltaic Layer"
    },
    {
      title: "Geode Enclave Cockpit",
      category: "Interior Ergonomics",
      desc: "Cabin interior designed as a hollow crystalline geode. Acoustic-dampening amethyst silica aerogel foam eliminates road resonance, while crystalline bio-leather seats adapt dynamically to driver posture.",
      spec: "Internal Noise: 28 dB at 80 mph • Bio-Haptic Feedback: 12 Nodes",
      highlight: "Acoustic Silica Metamaterial"
    },
    {
      title: "Volumetric Holographic HUD",
      category: "User Interface",
      desc: "Multi-focal holographic display projected through crystalline light-pipe waveguides directly into the driver's focal plane, eliminating dashboard screens in favor of spatial spatial widgets.",
      spec: "Refresh Rate: 240 Hz • Latency: 1.2 ms • Zero Focal Fatigue",
      highlight: "Photonic Waveguide Array"
    },
    {
      title: "Casimir ZPE Harmonic Core",
      category: "Quantum Propulsion",
      desc: "Mid-chassis cryo-stabilized chamber housing the zero-point energy Casimir cavity. Visible through an illuminated floor-well, radiating an ethereal ultraviolet luminescence.",
      spec: "Output: 963 HP continuous / 2,300 HP peak • Temp: 3.82 Kelvin",
      highlight: "Sub-Nanometer Casimir Gap (0.84 nm)"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-amethyst-500/40 p-5 sm:p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amethyst-500/20 text-amethyst-300 border border-amethyst-500/40 uppercase tracking-widest">
                2030 DESIGN STUDY
              </span>
              <span className="text-[9px] font-mono text-cyan-300 uppercase tracking-widest">
                PROJECT AMETHYST AETHERIS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-cyan-300 tracking-tight">
              2030 Tesla L023: The Crystalline Hypercar Concept
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl mt-1 leading-relaxed">
              Synthesizing mineral crystal geometry, prismatic light refraction, and quantum zero-point energy containment into a transcendent aerodynamic form.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="p-3 rounded-xl bg-purple-900/30 border border-purple-500/30 text-right">
              <div className="text-[9px] font-mono text-purple-300 uppercase">Aero Efficiency</div>
              <div className="text-lg font-mono font-bold text-white">0.178 <span className="text-[10px] text-cyan-400 font-normal">Cd</span></div>
            </div>
            <div className="p-3 rounded-xl bg-cyan-900/30 border border-cyan-500/30 text-right">
              <div className="text-[9px] font-mono text-cyan-300 uppercase">ZPE Output</div>
              <div className="text-lg font-mono font-bold text-white">963 - 2,300 <span className="text-[10px] text-amethyst-400 font-normal">HP</span></div>
            </div>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-4 mt-2 border-t border-white/10">
          <button
            onClick={() => setActiveSection("EXTERIOR_AERO")}
            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeSection === "EXTERIOR_AERO"
                ? "bg-purple-600/30 text-purple-200 border border-purple-500/60 shadow-[0_0_12px_rgba(168,85,247,0.35)]"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-purple-400" />
            <span>1. Crystalline Aerodynamics</span>
          </button>

          <button
            onClick={() => setActiveSection("INTERIOR_COCKPIT")}
            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeSection === "INTERIOR_COCKPIT"
                ? "bg-purple-600/30 text-purple-200 border border-purple-500/60 shadow-[0_0_12px_rgba(168,85,247,0.35)]"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            <Box className="w-3.5 h-3.5 text-purple-400" />
            <span>2. Geode Enclave Interior</span>
          </button>

          <button
            onClick={() => setActiveSection("HOLOGRAPHIC_UI")}
            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeSection === "HOLOGRAPHIC_UI"
                ? "bg-cyan-600/30 text-cyan-200 border border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.35)]"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-cyan-400" />
            <span>3. Volumetric Holographic HUD</span>
          </button>

          <button
            onClick={() => setActiveSection("QUANTUM_ZPE")}
            className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeSection === "QUANTUM_ZPE"
                ? "bg-indigo-600/30 text-indigo-200 border border-indigo-500/60 shadow-[0_0_12px_rgba(99,102,241,0.35)]"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            <Atom className="w-3.5 h-3.5 text-indigo-400" />
            <span>4. ZPE & Quantum Cores</span>
          </button>
        </div>
      </div>

      {/* Hero Visual Studio Showcase with Interactive Refractive Glass Controls */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 shadow-2xl">
        <div className="relative h-[320px] sm:h-[440px] w-full overflow-hidden group">
          <img
            src="/src/assets/images/tesla_l023_amethyst_concept_1781526776103.jpg"
            alt="2030 Tesla L023 Amethyst Crystal Concept"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
            referrerPolicy="no-referrer"
          />

          {/* Dynamic Light Refraction & Prismatic Sheen Overlay */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-screen transition-opacity duration-700"
            style={{
              background: `linear-gradient(${refractionAngle}deg, rgba(147, 51, 234, 0.25) 0%, rgba(6, 182, 212, 0.18) 45%, rgba(248, 250, 252, 0.2) 50%, rgba(192, 132, 252, 0.28) 55%, transparent 100%)`
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          {/* Floating HUD Annotations on Image */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
            <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-purple-500/40 text-[9px] font-mono text-purple-300 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Amethyst Refractive Lattice: Active</span>
            </span>
            <span className="text-[8px] font-mono text-white/50 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
              Refraction Dispersion Angle: {refractionAngle}°
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
            <button
              onClick={() => setLightMode("SOLAR_NOON")}
              className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all backdrop-blur-md ${
                lightMode === "SOLAR_NOON" ? "bg-amber-500/30 text-amber-200 border border-amber-500/50" : "bg-black/50 text-white/40"
              }`}
            >
              Solar Noon
            </button>
            <button
              onClick={() => setLightMode("NEON_DUSK")}
              className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all backdrop-blur-md ${
                lightMode === "NEON_DUSK" ? "bg-purple-500/30 text-purple-200 border border-purple-500/50" : "bg-black/50 text-white/40"
              }`}
            >
              Neon Dusk
            </button>
            <button
              onClick={() => setLightMode("QUANTUM_VOID")}
              className={`px-2 py-1 rounded text-[8px] font-mono uppercase transition-all backdrop-blur-md ${
                lightMode === "QUANTUM_VOID" ? "bg-cyan-500/30 text-cyan-200 border border-cyan-500/50" : "bg-black/50 text-white/40"
              }`}
            >
              Void UV
            </button>
          </div>

          {/* Bottom Interactive Spec Callout */}
          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 max-w-xl">
              <div className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Atom className="w-3 h-3 text-cyan-400" />
                <span>Featured Architecture: {facets[activeFacet].title}</span>
              </div>
              <p className="text-xs font-mono text-white/90 mt-1 leading-snug">
                {facets[activeFacet].desc}
              </p>
              <div className="text-[9px] font-mono text-cyan-300 font-bold mt-1.5">
                {facets[activeFacet].spec}
              </div>
            </div>

            {/* Slider for light refraction angle */}
            <div className="p-2.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-3 shrink-0">
              <Sliders className="w-3.5 h-3.5 text-purple-400" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[8px] font-mono text-white/50 uppercase">Prism Refraction: {refractionAngle}°</span>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={refractionAngle}
                  onChange={(e) => setRefractionAngle(Number(e.target.value))}
                  className="w-28 sm:w-36 accent-purple-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Facet Selector Chips */}
        <div className="p-3 bg-black/40 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[8px] font-mono text-white/40 uppercase shrink-0 font-bold">Focus:</span>
          {facets.map((f, idx) => (
            <button
              key={f.title}
              onClick={() => setActiveFacet(idx)}
              className={`px-2.5 py-1 rounded text-[8px] font-mono uppercase whitespace-nowrap transition-all cursor-pointer ${
                activeFacet === idx
                  ? "bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.3)] font-bold"
                  : "bg-white/5 text-white/50 hover:text-white"
              }`}
            >
              {f.title}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Content Details by Selected Pillar */}
      <AnimatePresence mode="wait">
        {activeSection === "EXTERIOR_AERO" && (
          <motion.div
            key="EXTERIOR_AERO"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  <span>Faceted Crystal Exoskeleton</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Unlike traditional rounded aerodynamic curves, the L023 employs <strong>polygonal laminar planes</strong> inspired by natural hexagonal quartz crystal facets. High-velocity air is broken into micro-vortices across sharp crystalline edges, delaying boundary-layer detachment and achieving a record <strong>0.178 Cd</strong> drag profile.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-cyan-300">
                  Surface Material: Graphene-Infused Amethyst Silica Carbon Matrix
                </div>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Palette className="w-4 h-4 text-purple-400" />
                  <span>Prismatic Refractive Finish</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The paint system utilizes <strong>nano-scale optical prism flakes</strong> suspended in high-clarity acrylic lacquer. The vehicle shifts in real-time from deep imperial violet under low ambient light, to vibrant electric lilac and shimmering quartz-white glints under direct sunlight, emulating the light dispersion of a mined geode.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-purple-300">
                  Spectral Bandwidth: 380 nm - 750 nm Continuous Dispersion
                </div>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Solar-Refractive Canopy</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The monolithic cockpit canopy is fabricated from synthetic electrochromic crystalline quartz. Embedded microscopic photovoltaic facets refract incident sunlight into concentrated focal lines, boosting solar photogeneration to <strong>4.82 kW</strong> while shielding passengers from thermal heat transfer.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-amber-300">
                  Transmissivity: Dynamically Variable 0.02% - 99.4%
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === "INTERIOR_COCKPIT" && (
          <motion.div
            key="INTERIOR_COCKPIT"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-amethyst-300 font-mono text-xs font-bold uppercase">
                  <Box className="w-4 h-4 text-amethyst-400" />
                  <span>Geode Enclave Passenger Cell</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Entering the cockpit feels like stepping into the hollow heart of an opened geode. Walls are sculpted from faceted acoustic aerogel panels that absorb all secondary vibrations, creating a serene 28 dB ultra-quiet acoustic sanctuary even at 100+ mph cruise.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-amethyst-300">
                  Acoustic Dampening: -38 dB vs traditional aluminum chassis
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Crystalline Steering Yoke</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The steer-by-wire yoke is crafted from translucent amethyst crystal resin with embedded capacitive haptic arrays. Force feedback is transmitted through piezoelectric crystalline micro-pulses, providing instantaneous road texture awareness without mechanical harshness.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-cyan-300">
                  Steering Ratio: Variable 8:1 to 14:1 (Zero Physical Column)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Atom className="w-4 h-4 text-purple-400" />
                  <span>Illuminated ZPE Floor-Well</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Between the two front seats sits a reinforced sapphire-crystal viewing viewport revealing the glowing zero-point energy Casimir cavity. The core emits a gentle cyan-ultraviolet pulse that synchronizes with vehicle acceleration and regenerative braking flows.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-purple-300">
                  Ambient Harmonic Lighting: 16.8M Color Spectral Sync
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === "HOLOGRAPHIC_UI" && (
          <motion.div
            key="HOLOGRAPHIC_UI"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
                    <Eye className="w-4 h-4 text-cyan-400" />
                    <span>Volumetric Multi-Focal Holographic Projection</span>
                  </div>
                  <span className="text-[8px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                    240 Hz Zero-Latency
                  </span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The dashboard features zero physical glass touchscreens. Instead, <strong>photonic crystal waveguides</strong> cast interactive volumetric 3D widgets directly into mid-air at natural optical focal distances (from 1.5 meters to infinity). Navigation arrows float seamlessly onto the actual roadway, highlighting the optimal solar-endurance trajectory.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-2 border-t border-white/5">
                  <div className="text-white/60">Spatial Resolution: <strong className="text-white">8K Spatial Voxel Grid</strong></div>
                  <div className="text-white/60">Eye Tracking: <strong className="text-cyan-300">Dual IR Crystalline Sensor</strong></div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                    <Radio className="w-4 h-4 text-purple-400" />
                    <span>Chromatic Mode Shift Spectrum</span>
                  </div>
                  <span className="text-[8px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
                    Neural Context Sync
                  </span>
                </div>
                <div className="space-y-1.5 text-[9px] font-mono">
                  <div className="p-2 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                    <span className="text-purple-300 font-bold">1. Chrono-Cruise Mode (410 nm Violet)</span>
                    <span className="text-white/50">Stress-reducing alpha rhythm lighting</span>
                  </div>
                  <div className="p-2 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                    <span className="text-cyan-300 font-bold">2. Quantum Warp / 2,300 HP (480 nm Cyan)</span>
                    <span className="text-white/50">High-contrast trajectory vectoring</span>
                  </div>
                  <div className="p-2 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                    <span className="text-amber-300 font-bold">3. Solar Harvest Surge (580 nm Topaz)</span>
                    <span className="text-white/50">Photogeneration flow heatmaps</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === "QUANTUM_ZPE" && (
          <motion.div
            key="QUANTUM_ZPE"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 space-y-2">
                <div className="flex items-center gap-2 text-indigo-300 font-mono text-xs font-bold uppercase">
                  <Atom className="w-4 h-4 text-cyan-400" />
                  <span>Casimir Cavity Vacuum Extraction</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The L023's continuous 963 HP output is sustained by parallel nanoscale silicon-carbide plates separated by a 0.84 nm gap. At this spacing, electromagnetic vacuum fluctuations generate a continuous zero-point energy flux, converting quantum potential directly into continuous propulsion without chemical combustion or physical battery depletion.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-cyan-300">
                  Gap Distance: 0.84 nm • Net Flux: 54.2 kW continuous ZPE
                </div>
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>128-Qubit Cryogenic Neuromorphic Unit</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Computing autonomous navigation, solar trajectory optimization, and vehicle balance is an on-board 128-qubit quantum processor cooled to 3.82 Kelvin by a closed-loop Stirling cryo-cooler. It evaluates over 10,000 potential routing corridors per millisecond.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-purple-300">
                  Processing: 8.4 PFLOPS Quantum Tensor Equivalent
                </div>
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs font-bold uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Photonic Optical Light-Pipes</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  All traditional copper vehicle wiring harnesses are eliminated. Data and command pulses are transmitted via high-purity crystalline optical conduits, immune to electromagnetic interference, solar flares, and high-voltage motor crosstalk.
                </p>
                <div className="pt-2 border-t border-white/5 text-[9px] font-mono text-emerald-300">
                  Bandwidth: 1.2 Tbps Full-Duplex Optical Backbone
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Amethyst Color Palette Reference Swatches */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Amethyst Mineral Spectral Palette Matrix
            </span>
          </div>
          <span className="text-[9px] font-mono text-white/40">
            Hexadecimal & Optical Dispersion Standards
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-1">
          {palette.map((p) => (
            <div key={p.name} className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1.5">
              <div 
                className="w-full h-8 rounded-md border border-white/20 shadow-inner"
                style={{ backgroundColor: p.hex }}
              />
              <div className="text-[9px] font-mono font-bold text-white leading-tight">
                {p.name}
              </div>
              <div className="text-[8px] font-mono text-cyan-300">
                {p.hex}
              </div>
              <div className="text-[7.5px] font-mono text-white/40 leading-tight">
                {p.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
