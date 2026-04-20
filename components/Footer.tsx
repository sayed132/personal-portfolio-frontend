"use client";

import Link from "next/link";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  ArrowUp,
  Facebook,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-export";
import { ScrollReveal } from "./ScrollReveal";

export default function Footer() {
  const { social, personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0c010a] py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
            <div>
              <h3 className="text-4xl md:text-6xl font-heading font-extrabold tracking-tight mb-8">
                Liking my work? <br />
                <span className="text-neon-cyan">Let&apos;s connect.</span>
              </h3>
              <p className="text-xl text-zinc-500 max-w-md">
                Feel free to reach out for collaborations or just a friendly
                hello.
              </p>
            </div>

            <div className="flex flex-col justify-end">
              <div className="flex flex-wrap gap-8">
                {[
                  { icon: Github, href: social.github, label: "GitHub" },
                  { icon: Linkedin, href: social.linkedin, label: "LinkedIn" },
                  { icon: Facebook, href: social.facebook, label: "Facebook" },
                  { icon: Twitter, href: social.twitter, label: "X (Twitter)" },
                  {
                    icon: Instagram,
                    href: social.instagram,
                    label: "Instagram",
                  },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 group-hover:text-neon-cyan transition-colors" />
                    <span className="text-xs font-bold tracking-widest uppercase">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="h-px w-full bg-white/5 mb-12" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <h4 className="text-lg font-heading font-bold">{personal.name}</h4>
            <p className="text-sm text-zinc-500 font-mono italic">
              Crafting robust digital experiences &copy; 2024
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group p-6 border border-white/10 rounded-full hover:border-white/40 transition-colors"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
