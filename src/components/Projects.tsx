"use client";

import { CheckCircle2, ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import ProjectVisuals from "./ProjectVisuals";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#00f5d4]">
            Selected Work
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-bone md:text-5xl">
            Real products built with{" "}
            <span className="text-gradient-brass">code &amp; craft.</span>
          </h2>
        </Reveal>

        <div className="mt-14 space-y-7">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <SpotlightCard accent={project.glowColor} className="p-6 md:p-9">
                <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.85fr]">
                  {/* Left: Project details */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                          style={{
                            borderColor: `${project.accentColor}55`,
                            color: project.accentColor,
                            backgroundColor: `${project.accentColor}16`,
                          }}
                        >
                          {project.badge}
                        </span>
                        <span className="text-xs font-medium text-muted">
                          {project.year}
                        </span>
                      </div>

                      {/* Real links (Live Demo / GitHub Repo) */}
                      {(project.href || project.repo) && (
                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.href && (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gradient-prism shimmer-hover relative inline-flex items-center gap-1.5 overflow-hidden rounded-full px-4 py-1.5 text-xs font-semibold text-[#04020c] shadow-[0_0_20px_rgba(0,245,212,0.3)] transition-transform hover:scale-105"
                            >
                              <ExternalLink size={13} />
                              {project.demoLabel || "Live Demo"}
                            </a>
                          )}
                          {project.repo && (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-bone transition-colors hover:border-[#00f5d4]/60 hover:text-[#00f5d4]"
                            >
                              <FolderGit2 size={13} />
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-bone md:text-3xl">
                      {project.title}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: project.accentColor }}
                    >
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-bone-dim/90 md:text-base">
                      {project.description}
                    </p>

                    {/* Key highlights */}
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-bone-dim/85"
                        >
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0"
                            style={{ color: project.accentColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-bone-dim"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Animated visual preview */}
                  <div className="w-full">
                    <ProjectVisuals id={project.id} href={project.href} />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
