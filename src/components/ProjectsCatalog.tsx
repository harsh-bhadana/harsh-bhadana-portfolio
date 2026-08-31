"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Beaker, Camera, ChevronDown, ChevronUp } from "lucide-react";

interface Specimen {
  name: string;
  description: string;
  badge: string;
}

interface Metric {
  label: string;
  value: string;
  tone?: "emerald" | "indigo" | "zinc";
}

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: "Live Specimen Lab" | "Production" | "Beta" | "Experimental";
  deployUrl: string;
  githubUrl: string;
  metrics?: Metric[];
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
  "Live Specimen Lab": "bg-emerald-50 border-emerald-200/70 text-emerald-700",
  Production: "bg-indigo-50 border-indigo-200/70 text-indigo-700",
  Beta: "bg-amber-50 border-amber-200/70 text-amber-700",
  Experimental: "bg-rose-50 border-rose-200/70 text-rose-700",
};

const metricToneStyles: Record<NonNullable<Metric["tone"]>, string> = {
  emerald: "bg-emerald-50/70 border-emerald-200/70 text-emerald-700",
  indigo: "bg-indigo-50/70 border-indigo-200/70 text-indigo-700",
  zinc: "bg-zinc-50 border-zinc-200/70 text-zinc-800",
};

export default function ProjectsCatalog() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("clicks");

  const projectsData: Project[] = [
    {
      id: "next-labs",
      title: "NextJS Labs",
      tagline: "40 experimental Next.js 16.5 & React 19.3 specimens across 6 labs",
      description:
        "A laboratory featuring 40 experimental Next.js 16.5 and React 19.3 specimens across 6 labs—isolating modern rendering strategies, concurrent performance primitives, security boundaries, and browser platform APIs, with a global Cmd+K command palette, catalog filters, and an in-page source viewer.",
      status: "Live Specimen Lab",
      deployUrl: "https://next-labs-one.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/next-labs",
      metrics: [
        { label: "Specimens", value: "40", tone: "emerald" },
        { label: "Labs", value: "6", tone: "indigo" },
        { label: "Next.js", value: "16.5", tone: "zinc" },
        { label: "React", value: "19.3", tone: "zinc" },
      ],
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
          badge: "Activity",
        },
      ],
      iconType: "beaker",
      launchLabel: "Launch Lab",
      featuresLabel: "Highlighted Specimens (40 Total Across 6 Labs)",
    },
    {
      id: "clicks",
      title: "Clicks — Photography Showcase",
      tagline: "Toroidal grid gallery, hardened stealth admin, Lighthouse 99/100/100/100",
      description:
        "A minimal, immersive photography gallery built around a toroidal shifting grid (4×3 desktop, 3×4 mobile), blur-to-black shuffle transitions, and directional lightbox gestures—backed by a hardened stealth admin console, accessibility/SEO polish, and automated E2E checks.",
      status: "Production",
      deployUrl: "https://clicks-nine.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/clicks",
      metrics: [
        { label: "Performance", value: "99", tone: "emerald" },
        { label: "Accessibility", value: "100", tone: "emerald" },
        { label: "Best Practices", value: "100", tone: "emerald" },
        { label: "SEO", value: "100", tone: "emerald" },
      ],
      techStack: [
        "Next.js 16.5",
        "React 19",
        "Tailwind CSS v4",
        "Framer Motion",
        "Vercel Blob",
        "Upstash Redis",
        "Exifr",
        "Vitest",
        "Playwright",
      ],
      features: [
        {
          name: "Toroidal Grid & GPU Motion",
          description:
            "Responsive 4×3 / 3×4 grid shifting every 4 seconds with diagonal circle morphing (~71%, 1/√2), blur-to-black shuffle, radial ambient glows, and intro dissolve.",
          badge: "GPU Motion",
        },
        {
          name: "Directional Lightbox & EXIF",
          description:
            "High-DPI full-screen gallery with swipe gestures, prev/next slide transitions, Web Share / copy link, and slide-up mobile EXIF sheet with city-level GPS.",
          badge: "Lightbox / UX",
        },
        {
          name: "Hardened Stealth Admin",
          description:
            "Zero-UI /admin#<SECRET> hash auth with 404 gating, timing-safe HMAC HttpOnly cookies, Upstash Redis rate limiting, and magic-byte upload validation.",
          badge: "Security",
        },
        {
          name: "A11y, SEO & E2E Reliability",
          description:
            'Global reducedMotion="user", dialog/live-region semantics, dynamic OG image, Photograph JSON-LD, /api/health, and Playwright E2E smoke tests in CI.',
          badge: "A11y / E2E",
        },
      ],
      iconType: "camera",
      launchLabel: "Launch Gallery",
      featuresLabel: "Key Showcase & Engineering Features",
    },
    {
      id: "whatnow",
      title: "WhatNow — AI Content Recommendation Engine",
      tagline: "Movie, TV & anime picks powered by TMDB, MongoDB & Gemini 3.6 Flash",
      description:
        "A personalized movie, TV, and anime recommendation app built with Next.js 16, React 19, MongoDB, and Gemini (default gemini-3.6-flash)—combining deterministic TMDB discovery, weighted collaborative filtering, 5-state rating signals, and structured AI scoring.",
      status: "Beta",
      deployUrl: "https://whatnow-swart.vercel.app/",
      githubUrl: "https://github.com/harsh-bhadana/whatnow",
      metrics: [
        { label: "AI Model", value: "Gemini 3.6", tone: "indigo" },
        { label: "Signal States", value: "5", tone: "zinc" },
        { label: "Media Types", value: "3", tone: "zinc" },
      ],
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
          badge: "Framer / Zustand",
        },
        {
          name: "Region-Aware Streaming & Swapping",
          description:
            "Auto-detects watch region from browser locale (with IN fallback) and swaps in reserve candidates instantly when dismissing or snoozing cards.",
          badge: "Localization",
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
        <span className="text-[10px] font-mono text-zinc-400">{projectsData.length} Projects</span>
      </div>

      <div className="space-y-4">
        {projectsData.map((project) => {
          const isExpanded = expandedProjectId === project.id;

          return (
            <article
              key={project.id}
              className={`premium-card rounded-2xl border bg-white overflow-hidden transition-all duration-300 ${
                isExpanded
                  ? "border-indigo-200/80 ring-1 ring-indigo-50 shadow-sm"
                  : "border-zinc-200 hover:border-zinc-300"
              }`}
            >
              {/* Project Header */}
              <div
                onClick={() => handleToggleExpand(project.id)}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div
                    className={`p-2.5 rounded-xl border shrink-0 mt-0.5 ${
                      project.iconType === "camera"
                        ? "bg-indigo-50 text-indigo-600 border-indigo-100"
                        : "bg-emerald-50 text-emerald-600 border-emerald-100"
                    }`}
                  >
                    {project.iconType === "camera" ? <Camera size={18} /> : <Beaker size={18} />}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-zinc-900 tracking-tight">
                        {project.title}
                      </h3>
                      <span
                        className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border whitespace-nowrap ${statusColors[project.status]}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-sans leading-snug">
                      {project.tagline}
                    </p>
                    <p className="text-[11px] font-mono text-zinc-400 truncate">
                      {project.deployUrl.replace("https://", "").replace(/\/$/, "")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
                  {/* Action Links */}
                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.deployUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-xl transition-all shadow-sm shadow-indigo-100 hover:shadow-md whitespace-nowrap"
                    >
                      <span>{project.launchLabel}</span>
                      <ExternalLink size={10} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 hover:text-zinc-950 text-[10px] font-mono px-3 py-1.5 rounded-xl transition-all whitespace-nowrap"
                    >
                      <GithubIcon size={10} />
                      <span>Source</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} ${project.title}`}
                    className="text-zinc-400 hover:text-zinc-700 p-1.5 rounded-lg border border-zinc-200/70 bg-zinc-50/70 transition-colors"
                  >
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
                    className="overflow-hidden border-t border-zinc-100 bg-zinc-50/40"
                  >
                    <div className="p-5 space-y-5">
                      {/* Metrics Strip */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div
                          className={`grid grid-cols-2 gap-2.5 ${
                            project.metrics.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
                          }`}
                        >
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className={`px-3 py-2 rounded-xl border flex items-baseline justify-between gap-2 ${
                                metricToneStyles[metric.tone ?? "zinc"]
                              }`}
                            >
                              <span className="text-[10px] font-mono uppercase tracking-wider opacity-80 truncate">
                                {metric.label}
                              </span>
                              <span className="text-sm font-bold font-mono whitespace-nowrap">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-xs text-zinc-600 leading-relaxed max-w-3xl font-sans">
                        {project.description}
                      </p>

                      {/* Specs/Features Grid */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                          {project.featuresLabel}
                        </span>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {project.features.map((feat) => (
                            <div
                              key={feat.name}
                              className="bg-white p-3.5 rounded-xl border border-zinc-200/70 shadow-sm hover:border-zinc-300 transition-all space-y-1.5"
                            >
                              <div className="flex justify-between items-start gap-2">
                                <span className="text-xs font-bold text-zinc-800 tracking-tight leading-snug">
                                  {feat.name}
                                </span>
                                <span className="text-[8px] font-mono font-bold bg-indigo-50 border border-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-md whitespace-nowrap shrink-0">
                                  {feat.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                                {feat.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-zinc-200/60">
                        <span className="text-[9px] font-mono uppercase text-zinc-400 mr-1 tracking-wider">
                          Stack
                        </span>
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[9px] font-mono bg-white border border-zinc-200 text-zinc-600 px-2 py-0.5 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </div>
  );
}
