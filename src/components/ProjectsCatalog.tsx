"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Beaker, Camera, ChevronDown, ChevronUp } from "lucide-react";

interface Specimen {
  name: string;
  description: string;
  badge: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  status: "Live Specimen Lab" | "Production" | "Beta" | "Experimental";
  deployUrl: string;
  githubUrl: string;
  techStack: string[];
  features: Specimen[];
  iconType: "beaker" | "camera";
  launchLabel: string;
  featuresLabel: string;
}

const GithubIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width={size}
    height={size}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const statusColors: Record<Project["status"], string> = {
  "Live Specimen Lab": "bg-emerald-50 border-emerald-100 text-emerald-600",
  Production: "bg-indigo-50 border-indigo-100 text-indigo-600",
  Beta: "bg-amber-50 border-amber-100 text-amber-600",
  Experimental: "bg-rose-50 border-rose-100 text-rose-600",
};

export default function ProjectsCatalog() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("next-labs");

  const projectsData: Project[] = [
    {
      id: "next-labs",
      title: "NextJS Labs",
      description:
        "A laboratory featuring 40 experimental Next.js 16.5 and React 19.3 specimens across 6 labs—isolating modern rendering strategies, concurrent performance primitives, security boundaries, and browser platform APIs, with a global Cmd+K command palette, catalog filters, and an in-page source viewer.",
      status: "Live Specimen Lab",
      deployUrl: "https://next-labs-one.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/next-labs",
      techStack: [
        "Next.js 16.5",
        "React 19.3",
        "React Compiler",
        "Tailwind CSS v4",
        "Framer Motion",
        "DevTools MCP",
      ],
      features: [
        {
          name: "Command Palette & Source Viewer",
          description:
            "Global Cmd+K quick-switcher with category filters, catalog filter pills, and collapsible in-page SourceDrawer / ServerSourceDrawer code inspection.",
          badge: "Cmd+K / RSC",
        },
        {
          name: "On-Demand Cache Invalidation",
          description:
            'Surgical cache purging combining "use cache", cacheTag(), cacheLife profiles, and revalidateTag().',
          badge: "use cache",
        },
        {
          name: "PPR Dashboard & Streaming",
          description:
            "Partial Prerendering paired with streamed React Server Component slots, SSE live push, and token-by-token AI streams.",
          badge: "PPR / Streaming",
        },
        {
          name: "Concurrent Priority & Virtualization",
          description:
            "Visualizes useTransition scheduling, Web Worker offloading, and 50k-row DOM virtualization keeping mounted nodes flat.",
          badge: "useTransition",
        },
        {
          name: "Offscreen State & Optimistic UI",
          description:
            "Preserves draft state in hidden tabs with React 19.3 <Activity> alongside instant useOptimistic mutations and server-action CRUD.",
          badge: "Activity / useOptimistic",
        },
      ],
      iconType: "beaker",
      launchLabel: "Launch Lab",
      featuresLabel: "Highlighted Specimens (40 Total Across 6 Labs)",
    },
    {
      id: "clicks",
      title: "Clicks — Photography Showcase",
      description:
        "A minimal, immersive photography gallery with a toroidal shifting grid (4×3 desktop, 3×4 mobile), blur-to-black shuffle transitions, directional lightbox gestures, and a hardened stealth admin console.",
      status: "Production",
      deployUrl: "https://clicks-nine.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/clicks",
      techStack: [
        "Next.js 16.5",
        "React 19",
        "Tailwind CSS v4",
        "Framer Motion",
        "Vercel Blob",
        "Exifr",
        "Vitest",
      ],
      features: [
        {
          name: "Toroidal Grid & Blur-to-Black Shuffle",
          description:
            "Responsive 4×3 / 3×4 grid shifting every 4 seconds with diagonal circle morphing (~71%, 1/√2), multi-stop radial ambient glows, CLICKS intro dissolve, and Pause/Play control.",
          badge: "Framer Motion",
        },
        {
          name: "Directional Lightbox & Mobile EXIF",
          description:
            "Full-screen high-DPI images with prev/next slide transitions, mobile swipe gestures, floating pill toolbar, Web Share / copy link, and slide-up EXIF sheet with city-level GPS.",
          badge: "Lightbox / UX",
        },
        {
          name: "Hardened Stealth Admin Console",
          description:
            "Hash-fragment auth (/admin#<SECRET>) with 404 gating, SHA-256 timingSafeEqual checks, 7-day HMAC HttpOnly cookies, Origin verification, and login rate limiting.",
          badge: "Security / Auth",
        },
        {
          name: "Safe Uploads & Automated CI",
          description:
            "Raster MIME allowlist with magic-byte checks, client-side compression, EXIF extraction, and GitHub Actions CI covering lint, typecheck, Vitest, and audit.",
          badge: "Blob / CI",
        },
      ],
      iconType: "camera",
      launchLabel: "Launch Gallery",
      featuresLabel: "Key Showcase Features",
    },
    {
      id: "whatnow",
      title: "WhatNow — AI Content Recommendation Engine",
      description:
        "A personalized movie, TV, and anime recommendation app built with Next.js 16, React 19, MongoDB, and Gemini (default gemini-3.6-flash)—combining deterministic TMDB discovery, weighted collaborative filtering, 5-state rating signals, and structured AI scoring.",
      status: "Beta",
      deployUrl: "https://whatnow-swart.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/whatnow",
      techStack: [
        "Next.js 16",
        "React 19",
        "Gemini 3.6 Flash",
        "TMDB API",
        "MongoDB",
        "Auth.js / NextAuth v5",
        "Zustand",
        "Zod",
        "Tailwind CSS v4",
        "Framer Motion",
        "Vitest",
      ],
      features: [
        {
          name: "Hybrid AI + Collaborative Filtering",
          description:
            "Matches taste profiles via weighted MongoDB overlap scoring, then ranks TMDB candidates using configurable Gemini AI scoring and ≤5-word cleverTag badges.",
          badge: "Gemini / MongoDB",
        },
        {
          name: "5-State Rating Signals",
          description:
            "Cleanly separates Loved, Liked, Seen, Not Tonight (Snooze), and Disliked—so browsing details never pollutes your taste profile.",
          badge: "Signal Design",
        },
        {
          name: "Swipe Preference Tuner",
          description:
            "Swipe or tap TMDB-verified benchmark titles to calibrate recommendations quickly, with weekly automated benchmark curation.",
          badge: "Framer Motion / Zustand",
        },
        {
          name: "Region-Aware Streaming & Swapping",
          description:
            "Auto-detects watch region from browser locale (with IN fallback) and swaps in reserve candidates instantly when dismissing or snoozing cards.",
          badge: "UX / Localization",
        },
      ],
      iconType: "beaker",
      launchLabel: "Launch App",
      featuresLabel: "Platform Features",
    },
  ];

  const handleToggleExpand = (id: string) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xs font-mono uppercase text-zinc-400 tracking-wider">
          Featured Projects
        </h2>
        <span className="text-[10px] font-mono text-zinc-350">{projectsData.length} Projects</span>
      </div>

      <div className="space-y-4">
        {projectsData.map((project) => {
          const isExpanded = expandedProjectId === project.id;

          return (
            <div
              key={project.id}
              className={`premium-card rounded-2xl border bg-white overflow-hidden transition-all duration-300 ${
                isExpanded ? "border-zinc-350/50 shadow-sm" : "border-zinc-200"
              }`}
            >
              {/* Project Header */}
              <div
                onClick={() => handleToggleExpand(project.id)}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2.5">
                    <div
                      className={`p-2 rounded-xl border shrink-0 ${
                        project.iconType === "camera"
                          ? "bg-indigo-50 text-indigo-650 border-indigo-100"
                          : "bg-emerald-50 text-emerald-600 border-emerald-100"
                      }`}
                    >
                      {project.iconType === "camera" ? (
                        <Camera size={18} className="animate-pulse" />
                      ) : (
                        <Beaker size={18} className="animate-pulse" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-bold text-zinc-900 tracking-tight">
                          {project.title}
                        </h3>
                        <span
                          className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border ${statusColors[project.status]}`}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-zinc-455 mt-0.5">
                        {project.deployUrl.replace("https://", "")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3">
                  {/* Action Links */}
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.deployUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-xl transition-all shadow-sm shadow-indigo-100 hover:shadow-md"
                    >
                      <span>{project.launchLabel}</span>
                      <ExternalLink size={10} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-655 hover:text-zinc-900 text-[10px] font-mono px-3 py-1.5 rounded-xl transition-all"
                    >
                      <GithubIcon size={10} />
                      <span>Source</span>
                    </a>
                  </div>

                  <button className="text-zinc-400 hover:text-zinc-600 p-1.5 rounded-lg border border-zinc-100 bg-zinc-50/50">
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              </div>

              {/* Collapsible Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-t border-zinc-100 bg-zinc-50/20"
                  >
                    <div className="p-5 space-y-4">
                      {/* Description */}
                      <p className="text-xs text-zinc-655 leading-relaxed max-w-3xl font-sans">
                        {project.description}
                      </p>

                      {/* Specs/Features Grid */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                          {project.featuresLabel}
                        </span>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {project.features.map((feat, idx) => (
                            <div
                              key={idx}
                              className="bg-white p-3.5 rounded-xl border border-zinc-200/60 shadow-sm hover:border-zinc-300 transition-all flex flex-col justify-between space-y-2"
                            >
                              <div className="space-y-1">
                                <div className="flex justify-between items-start">
                                  <span className="text-xs font-bold text-zinc-800 tracking-tight">
                                    {feat.name}
                                  </span>
                                  <span className="text-[8px] font-mono font-bold bg-indigo-50 border border-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-md">
                                    {feat.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                                  {feat.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[9px] font-mono bg-zinc-100 border border-zinc-200 text-zinc-500 px-2 py-0.5 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
