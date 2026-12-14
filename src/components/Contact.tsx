"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, GraduationCap, Copy, Check, Send, ArrowUpRight } from "lucide-react";
import { personal, profiles } from "@/data/portfolio";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import ProfileIcon from "./ProfileIcon";

type ContactChannel = {
  id: string;
  label: string;
  value: string;
  copyValue: string;
  href: string;
  icon: typeof Mail;
  accent: string;
  glow: string;
};

export default function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [targetEmail, setTargetEmail] = useState(personal.email);

  const channels: ContactChannel[] = [
    {
      id: "phone",
      label: "Phone / Call",
      value: personal.phoneFormatted,
      copyValue: personal.phone,
      href: `tel:${personal.phone}`,
      icon: Phone,
      accent: "text-[#00f5d4]",
      glow: "rgba(0, 245, 212, 0.22)",
    },
    {
      id: "personal-email",
      label: "Personal Email",
      value: personal.email,
      copyValue: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      accent: "text-[#ff66b2]",
      glow: "rgba(255, 46, 147, 0.22)",
    },
    {
      id: "college-email",
      label: "IIIT Bhagalpur Email",
      value: personal.collegeEmail,
      copyValue: personal.collegeEmail,
      href: `mailto:${personal.collegeEmail}`,
      icon: GraduationCap,
      accent: "text-[#c084fc]",
      glow: "rgba(139, 92, 246, 0.24)",
    },
  ];

  const handleCopy = async (id: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || "Visitor"}`
    );
    const body = encodeURIComponent(
      message || "Hi Vinayak, I came across your portfolio and would love to connect!"
    );
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff66b2]">
            Contact
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-bone md:text-5xl">
            Let&apos;s build, collaborate, or{" "}
            <span className="text-gradient-brass">say hello.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm text-bone-dim/85 md:text-base">
            Reach out anytime via phone, personal email, or my IIIT Bhagalpur institute address.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Contact cards */}
          <div className="space-y-4">
            {channels.map((ch, i) => {
              const Icon = ch.icon;
              const isCopied = copiedId === ch.id;
              return (
                <Reveal key={ch.id} delay={i * 0.08}>
                  <SpotlightCard accent={ch.glow} className="p-5">
                    <div className="flex items-center justify-between gap-4">
                      <a
                        href={ch.href}
                        className="flex min-w-0 flex-1 items-center gap-4 group"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06]">
                          <Icon size={20} className={ch.accent} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                            {ch.label}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-medium text-bone transition-colors group-hover:text-[#00f5d4] md:text-base">
                            {ch.value}
                          </p>
                        </div>
                      </a>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => handleCopy(ch.id, ch.copyValue)}
                        aria-label={`Copy ${ch.label}`}
                        className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs text-bone-dim transition-colors hover:border-[#00f5d4]/50 hover:text-[#00f5d4]"
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} className="text-[#00f5d4]" />
                            <span className="text-[#00f5d4]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Quick message composer */}
          <Reveal delay={0.18}>
            <SpotlightCard
              accent="rgba(139, 92, 246, 0.22)"
              hoverLift={false}
              className="h-full p-6 md:p-7"
            >
              <h3 className="font-display text-xl font-semibold text-bone">
                Send a Quick Note
              </h3>
              <p className="mt-1 text-xs text-muted">
                Choose your preferred inbox and compose directly.
              </p>

              <form onSubmit={handleSend} className="mt-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Personal Gmail", addr: personal.email },
                    { label: "IIITBH Mail", addr: personal.collegeEmail },
                  ].map((opt) => (
                    <button
                      key={opt.addr}
                      type="button"
                      onClick={() => setTargetEmail(opt.addr)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        targetEmail === opt.addr
                          ? "border-[#00f5d4]/60 bg-[#00f5d4]/15 text-[#00f5d4]"
                          : "border-white/15 bg-white/[0.04] text-muted hover:text-bone"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="visitor-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-muted/70 focus:border-[#00f5d4]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="visitor-msg" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="visitor-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message for Vinayak..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-muted/70 focus:border-[#00f5d4]/60 focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-prism shimmer-hover relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold text-[#04020c]"
                >
                  <Send size={15} />
                  Open Email to {targetEmail === personal.email ? "Gmail" : "IIITBH"}
                </motion.button>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Developer & Competitive Programming Profiles */}
        <Reveal delay={0.22}>
          <div className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Developer &amp; Competitive Coding Profiles
            </p>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {profiles.map((p) => (
                <a
                  key={p.id}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass group flex items-center justify-between gap-3 rounded-xl border border-white/12 px-4 py-3.5 transition-all hover:-translate-y-0.5 ${p.borderHover}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <ProfileIcon id={p.id} size={18} className={`shrink-0 ${p.accent}`} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-bone">{p.label}</p>
                      <p className="truncate text-[11px] text-muted">{p.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bone"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
