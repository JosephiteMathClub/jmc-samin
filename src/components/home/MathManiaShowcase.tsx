"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Calendar,
  Sparkles,
  Award,
  Users,
  Compass,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Brain,
  Zap,
  Target,
  FileText,
  Clock,
  MapPin,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "../animations/Reveal";

const FESTIVAL_SEGMENTS = {
  individual: [
    { name: "Find-based Math Olympiad", desc: "Speed and numerical precision tackling non-routine olympiad problems." },
    { name: "Proof-based Math Olympiad", desc: "Rigorous logical deductions, lemma formulations, and formal proofs." },
    { name: "IQ Test", desc: "Fluid intelligence, cognitive reasoning, visual-spatial logic, and pattern matrices." },
    { name: "Human Calculator", desc: "High-octane mental arithmetic playoffs without scratch paper." },
    { name: "Genesis", desc: "Exploration of foundational constants, historical origins, and timeless mathematical breakthroughs." },
    { name: "Geometry Dash", desc: "High-speed Euclidean, coordinate, circle geometry, and vector problems." },
    { name: "Probability Pressure", desc: "Combinatorics, odds, and distributions under intense countdown pressure." },
    { name: "Crack the Code", desc: "Cryptanalysis, substitution ciphers, binary logic, and modular arithmetic." },
    { name: "Sudoku", desc: "High-difficulty constraint solving, spatial pattern elimination, and speed." },
    { name: "Rubik's Cube Showdown", desc: "Speedcubing tournament for 3x3, 4x4, and custom algorithm showdowns." },
    { name: "5 Minute Professor", desc: "Concise academic presentations breaking down complex mathematical concepts." },
    { name: "Calculus Bee", desc: "Live blackboard integration and differentiation knockout matches." }
  ],
  team: [
    { name: "Escape Room", desc: "Immersive physical and mathematical cipher-cracking quest to escape within 30 minutes." },
    { name: "Tic-Tac-Toe", desc: "Strategic matrix and game-theory playoffs with mathematical turn conditions." },
    { name: "Treasure Hunt", desc: "Campus-wide multi-dimensional problem-solving trail across historic Josephite corridors." },
    { name: "Wall Magazine Display", desc: "Creative physical exhibitions detailing mathematical history, research, and discoveries." }
  ]
};

const PILLARS = [
  {
    role: "Executive Committee (EC)",
    title: "Ground Leadership & Operational Logistics",
    desc: "Handled day-to-day coordination, segment management, and flawless logistics ensuring all 22 festival challenges ran with precision."
  },
  {
    role: "Moderators",
    title: "Academic Oversight & Structured Mentorship",
    desc: "Anchored the festival in institutional excellence, academic rigor, and structured guidance passing down intellectual values."
  },
  {
    role: "Alumni Network",
    title: "Generational Legacy & Enduring Support",
    desc: "Bridged generations of Josephites, mentoring competitors and preserving a decade-long culture of critical thinking and leadership."
  }
];

export const MathManiaShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "segments" | "partnership" | "leadership">("overview");

  return (
    <section
      id="math-mania"
      className="py-24 md:py-36 relative overflow-hidden border-b border-white/[0.05] bg-[#020612]"
      style={{
        '--bg-section-color': '#020612',
        '--bg-dot-color': 'rgba(245, 158, 11, 0.22)',
        '--bg-grid-line-color': 'rgba(245, 158, 11, 0.02)',
        '--bg-dot-spacing': '28px',
        '--bg-grid-size': '112px',
      } as React.CSSProperties}
    >
      {/* Background Ambience Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <Reveal direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-mono font-black tracking-[0.4em] uppercase border border-amber-500/20 shadow-[0_0_25px_rgba(245,158,11,0.15)]">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              September 24 – 26, 2026 // Campus Festival
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-white leading-[1.05] mb-6">
              8th Josephite <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent italic font-serif font-light">Math Mania 2026</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              From September 24 to September 26, 2026, <span className="text-white font-medium">St. Joseph Higher Secondary School</span> proudly hosted one of the country&apos;s most anticipated academic festivals. Organized by the <span className="text-amber-400 font-medium">Josephite Math Club (JMC)</span>, this landmark event transformed the campus into a vibrant hub for brilliant young minds, problem-solvers, and mathematical enthusiasts.
            </p>
          </Reveal>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-display text-amber-400">22</span>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Total Segments</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-display text-amber-400">15</span>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Offline Battles</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-display text-amber-400">BdMO</span>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Official Gateway</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-display text-amber-400">&infin;</span>
              <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">&ldquo;Limit is Infinity&rdquo;</span>
            </div>
          </div>
        </div>

        {/* Feature Grid / Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Card 1: BdMO & Ganit School Partnership */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-amber-500/10 via-amber-950/20 to-black/80 border border-amber-500/20 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[70px] pointer-events-none" />
            
            <div className="relative z-10 space-y-4 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-black tracking-widest uppercase border border-amber-500/30">
                <Award className="w-3.5 h-3.5" /> A Gateway to National Excellence
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Academic Partnership with Bangladesh Math Olympiad &amp; Ganit School
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
                A defining milestone of this year&apos;s edition was its official academic partnership with the <strong className="text-amber-300 font-semibold">Bangladesh Math Olympiad (BdMO)</strong> and <strong className="text-amber-300 font-semibold">Ganit School</strong>.
              </p>
              <div className="p-4 rounded-2xl bg-black/40 border border-amber-500/20 text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Direct BdMO Regional Qualification:</strong> Top performers in premier Olympiad segments secure direct qualification for the regional round of the Bangladesh Math Olympiad.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Seamless National Recognition:</strong> Bridging institutional passion with national-level prestige, high-caliber problem sets, and certified evaluation.</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                Official Partner: BdMO &bull; Ganit School
              </span>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
              >
                Explore Festival Tracks <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Festival Motto & Driving Force */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-black/80 border border-indigo-500/20 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[70px] pointer-events-none" />

            <div className="relative z-10 space-y-4 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-black tracking-widest uppercase border border-indigo-500/30">
                <Compass className="w-3.5 h-3.5" /> The Driving Force &amp; Legacy
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Leadership, Mentorship, and Generational Heritage
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed font-light">
                The seamless execution and massive success of a festival of this scale reflect a profound collective effort:
              </p>

              <div className="space-y-3">
                {PILLARS.map((p, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-colors">
                    <span className="text-[10px] font-mono font-black uppercase text-indigo-400 tracking-wider block">
                      {p.role} &bull; {p.title}
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed mt-1 font-light">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-indigo-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-serif italic text-zinc-300">&ldquo;Let Infinity Be Your Limit&rdquo;</span>
                <span className="text-amber-400 text-lg font-bold">&infin;</span>
              </div>
              <Link
                href="/about"
                className="text-xs font-mono font-black uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors inline-flex items-center gap-1.5"
              >
                About JMC Legacy <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 22 Diverse Segments Showcase */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-black/60 border border-white/10 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/5">
            <div>
              <span className="text-[10px] font-mono font-black text-amber-400 tracking-[0.4em] uppercase block mb-2">
                3 Action-Packed Days &bull; 22 Segments Lineup
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Diverse Segments and Immersive Challenges
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light mt-2 max-w-2xl">
                15 offline competitive events testing analytical depth, speed, strategic thinking, and collaboration across two main arenas:
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  activeTab === "overview" ? "bg-amber-500 text-black" : "bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                Individual ({FESTIVAL_SEGMENTS.individual.length})
              </button>
              <button
                onClick={() => setActiveTab("segments")}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  activeTab === "segments" ? "bg-amber-500 text-black" : "bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                Team &amp; Interactive ({FESTIVAL_SEGMENTS.team.length})
              </button>
            </div>
          </div>

          {/* Individual & Intellectual Showdowns */}
          {activeTab === "overview" && (
            <div>
              <h4 className="text-xs font-mono font-black uppercase tracking-[0.3em] text-zinc-400 mb-6 flex items-center gap-2">
                <Brain className="w-4 h-4 text-amber-400" /> Individual &amp; Intellectual Showdowns
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FESTIVAL_SEGMENTS.individual.map((seg, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amber-500/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-500">0{i + 1}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 opacity-60 group-hover:scale-150 transition-transform" />
                    </div>
                    <h5 className="text-sm font-bold text-white uppercase tracking-tight group-hover:text-amber-400 transition-colors mb-1.5">
                      {seg.name}
                    </h5>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {seg.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team & Interactive Adventures */}
          {activeTab === "segments" && (
            <div>
              <h4 className="text-xs font-mono font-black uppercase tracking-[0.3em] text-zinc-400 mb-6 flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-400" /> Team &amp; Interactive Adventures
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FESTIVAL_SEGMENTS.team.map((seg, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-black">
                        Team Challenge 0{i + 1}
                      </span>
                      <Users className="w-4 h-4 text-indigo-400" />
                    </div>
                    <h5 className="text-base font-bold text-white uppercase tracking-tight group-hover:text-indigo-400 transition-colors mb-2">
                      {seg.name}
                    </h5>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {seg.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Call to Action */}
          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                Official Festival Portal Active &bull; St. Joseph Higher Secondary School
              </span>
              <p className="text-[11px] text-zinc-500 font-light">
                Cementing St. Joseph&apos;s legacy as a premier cradle of critical thinking and intellectual growth.
              </p>
            </div>
            <Link
              href="/events"
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
            >
              Participate Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
