"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, ChevronDown, ChevronUp } from "lucide-react";

interface Achievement {
  text: string;
  metric?: string;
}

interface TimelineItem {
  id: string;
  type: "work" | "education";
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: Achievement[];
  skills: string[];
}

export default function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>("tcz-digital");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const timelineData: TimelineItem[] = [
    {
      id: "tcz-digital",
      type: "work",
      role: "Frontend Developer (Senior Associate – Technology)",
      company: "TCZ Digital Pvt. Ltd. (Royal Enfield & Somani Projects)",
      period: "Dec 2021 – Present (5 yrs)",
      description:
        "Intern (Dec 2021) → Associate – Technology (Mar 2022) → Senior Associate – Technology (Apr 2025). Building secure, high-performance frontend systems for Royal Enfield and Somani.",
      achievements: [
        {
          text: "Architected the Royal Enfield internal bidding & operations dashboard from scratch using Next.js App Router, Redux Toolkit, and Firebase, establishing reusable UI component patterns.",
          metric: "Architecture",
        },
        {
          text: "Engineered a live motorcycle bidding platform with Firebase real-time listeners to synchronize bid updates across concurrent sessions.",
          metric: "Real-Time Sync",
        },
        {
          text: "Implemented cryptographic hash validation (SHA-256) across API payloads and responses to verify data integrity.",
          metric: "Payload Integrity",
        },
        {
          text: "Enforced strict Content Security Policy (CSP) headers to mitigate XSS and clickjacking vulnerabilities.",
          metric: "CSP Hardened",
        },
        {
          text: "Integrated the Ride Sure web platform into the Royal Enfield ecosystem with shared authentication and Google Analytics event tracking.",
          metric: "Shared Auth",
        },
        {
          text: "Built Somani's interactive shipment tracking and logistics dashboard using React.js and Redux, streamlining REST API payloads to reduce redundant fetches.",
          metric: "API Optimization",
        },
      ],
      skills: [
        "Next.js",
        "React.js",
        "Redux Toolkit",
        "Firebase",
        "Tailwind CSS",
        "CSP",
        "Hash Validation",
        "Google Analytics",
        "REST APIs",
        "Shared Auth",
        "Data Visualization",
        "React Hooks",
      ],
    },

    {
      id: "education-du",
      type: "education",
      role: "Bachelor of Commerce (B.Com)",
      company: "Dyal Singh College (Evening), University of Delhi",
      period: "2018 – 2021",
      description:
        "Completed undergraduate studies in commerce while building a foundation in web development and frontend engineering.",
      achievements: [],
      skills: ["Commerce", "Web Fundamentals"],
    },
    {
      id: "professional-development",
      type: "work",
      role: "Mentorship & Engineering Standards",
      company: "Leadership & Open Source",
      period: "Ongoing",
      description:
        "Mentoring junior developers, driving refactoring initiatives, and advocating for modern frontend standards.",
      achievements: [
        {
          text: "Mentored 3+ junior frontend developers, conducting code reviews and pair programming sessions to elevate code quality.",
        },
        {
          text: "Led refactoring sprints to migrate legacy codebases to functional React components and custom React hooks.",
        },
        {
          text: "Contributed to internal styling guides, ESLint rules, and component documentation to improve developer onboarding and speed.",
        },
      ],
      skills: ["Mentorship", "Code Review", "Refactoring", "Clean Code", "Git/GitHub"],
    },
  ];

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const allSkills = Array.from(new Set(timelineData.flatMap((item) => item.skills)));

  return (
    <div className="space-y-6">
      {/* Skill Filters */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono text-zinc-400 uppercase block">Filter by skill</span>
        <div className="flex flex-wrap gap-1.5">
          {allSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-all duration-200 ${
                selectedSkill === skill
                  ? "bg-indigo-50 text-indigo-600 border-indigo-200 font-semibold"
                  : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-300 hover:text-zinc-800"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Tree */}
      <div className="relative border-l border-zinc-200 ml-3 md:ml-4 space-y-6">
        {timelineData
          .filter((item) => !selectedSkill || item.skills.includes(selectedSkill))
          .map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} className="relative pl-6 md:pl-8">
                {/* Node Icon */}
                <div
                  className={`absolute -left-3.5 top-1.5 w-7 h-7 rounded-full flex items-center justify-center border text-xs transition-colors duration-300 bg-white ${
                    isExpanded
                      ? "border-indigo-600 text-indigo-600"
                      : "border-zinc-200 text-zinc-400"
                  }`}
                >
                  {item.type === "work" ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                </div>

                {/* Timeline Box */}
                <div
                  className={`premium-card rounded-2xl p-4 bg-white ${
                    isExpanded ? "border-zinc-350/50" : "border-zinc-200"
                  }`}
                >
                  {/* Top Bar Header */}
                  <div
                    onClick={() => handleToggle(item.id)}
                    className="flex justify-between items-start cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-col md:flex-row md:items-center space-y-0.5 md:space-y-0 md:space-x-2">
                        <h3 className="text-sm font-bold text-zinc-800 tracking-wide">
                          {item.role}
                        </h3>
                        <span className="hidden md:inline text-zinc-300">|</span>
                        <span className="text-xs font-semibold text-indigo-600">
                          {item.company}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-[10px] text-zinc-400 font-mono">
                        <Calendar size={10} />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <button className="text-zinc-400 hover:text-zinc-600 ml-2">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  {/* Collapsible achievements */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-zinc-100 mt-3 space-y-2">
                          <span className="text-[10px] font-mono text-zinc-400 uppercase block">
                            Key Impact
                          </span>
                          <div className="space-y-2">
                            {item.achievements.map((ach, idx) => (
                              <div
                                key={idx}
                                className="flex justify-between items-start md:items-center bg-zinc-50 p-2.5 rounded-xl border border-zinc-100"
                              >
                                <p className="text-xs text-zinc-600 pr-4 leading-relaxed font-sans">
                                  {ach.text}
                                </p>
                                {ach.metric && (
                                  <span className="text-[9px] font-mono font-bold bg-indigo-50 border border-indigo-100 text-indigo-600 px-2 py-0.5 rounded-md shrink-0">
                                    {ach.metric}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tag Badges */}
                  <div className="flex flex-wrap gap-1 mt-4">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSkill(selectedSkill === skill ? null : skill);
                        }}
                        className={`text-[9px] font-mono px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                          selectedSkill === skill
                            ? "bg-indigo-55/20 text-indigo-650 border border-indigo-200"
                            : "bg-zinc-100 border border-zinc-200 text-zinc-500 hover:text-zinc-700"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
