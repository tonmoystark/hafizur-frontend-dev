import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import pro1 from "../assets/pro1.webp";

const roles = [
  "Frontend Developer",
  "JavaScript Enthusiast",
  "React Developer",
  "Web Developer",
  "TypeScript Enthusiast",
  "UI Engineer",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Hero = () => {
  const [text, setText] = useState(roles[0]);
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];

    if (!isDeleting && text === current) {
      const pause = setTimeout(() => setIsDeleting(true), 1600);
      return () => clearTimeout(pause);
    }

    if (isDeleting && text === "") {
      const next = setTimeout(() => {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }, 240);
      return () => clearTimeout(next);
    }

    const speed = isDeleting ? 45 : 80;
    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1),
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#161513] text-[#efe9de]"
    >
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left column: identity, positioning, primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Role readout */}
            <div className="inline-flex items-center gap-2.5 mb-8 min-h-5">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#e29443] shrink-0"
              />
              <span className="font-mono-meta text-xs tracking-[0.01em] text-[#aaa398]">
                {text}
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-3.5 align-middle ml-1 bg-[#e29443]/70"
                />
              </span>
            </div>

            <h1 className="font-heading text-[40px] sm:text-[56px] lg:text-[64px] font-medium leading-[1.04] tracking-[-0.03em] text-[#efe9de]">
              Hafizur Rahman
            </h1>

            <p className="mt-6 text-lg sm:text-[19px] leading-[1.55] font-normal text-[#aaa398] max-w-[34rem]">
              Frontend developer building responsive, performance-focused web
              applications with React, JavaScript, and TypeScript.
            </p>

            {/* Primary & secondary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#efe9de] text-[#161513] text-sm font-medium transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#ffffff] active:scale-[0.98]"
              >
                View projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#262421] text-[#efe9de] text-sm font-medium border border-[#efe9de]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#2f2c28] hover:border-[#efe9de]/18 active:scale-[0.98]"
              >
                Contact me
              </a>
            </div>

            {/* Quiet utility strip: resume + social links */}
            <div className="mt-12 pt-6 w-full border-t border-[#efe9de]/8 flex flex-wrap items-center justify-between gap-4">
              <a
                href="./hafizur-frontend-resume.pdf"
                download
                className="inline-flex items-center gap-2 text-sm text-[#aaa398] transition-colors duration-150 hover:text-[#efe9de]"
              >
                <Download className="w-4 h-4 text-[#8a847a]" strokeWidth={1.5} />
                <span>Download resume</span>
              </a>

              <div className="flex items-center gap-5">
                <a
                  href="https://github.com/tonmoystark"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 text-sm text-[#8a847a] transition-colors duration-150 hover:text-[#efe9de]"
                >
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                  <span className="hidden sm:inline">GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/md-hafizur-rahman-69b723258/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 text-sm text-[#8a847a] transition-colors duration-150 hover:text-[#efe9de]"
                >
                  <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>

                <a
                  href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCJfpsNNFhVxJRRkmMvpGVssrHbVlwHWRgJJfBgblBRqRjzpSVSSDfkdlkbPsQmqMRscJVZg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                  className="inline-flex items-center gap-2 text-sm text-[#8a847a] transition-colors duration-150 hover:text-[#efe9de]"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: featured application preview moment */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              {/* Quiet browser bar */}
              <div className="flex items-center justify-between px-3 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#efe9de]/15" />
                  <span className="w-2 h-2 rounded-full bg-[#efe9de]/15" />
                  <span className="w-2 h-2 rounded-full bg-[#efe9de]/15" />
                </div>
                <span className="font-mono-meta text-[12px] text-[#8a847a] truncate max-w-[14rem]">
                  task-flow-employee-task-manager.vercel.app
                </span>
              </div>

              {/* Real product frame */}
              <div className="rounded-lg overflow-hidden bg-[#12110f] border border-[#efe9de]/6">
                <img
                  src={pro1}
                  alt="Task Flow Management App interface showing role-based admin task assignment and employee status tracking"
                  width={1200}
                  height={750}
                  fetchPriority="high"
                  className="w-full aspect-[16/10] object-cover object-top block"
                />
              </div>

              {/* Caption metadata */}
              <div className="px-3 pt-3 pb-2 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-meta text-xs text-[#8a847a]">
                    <span className="text-[#e29443]">01</span> / Featured build
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#efe9de]">
                    Task Flow Management App
                  </p>
                </div>

                <a
                  href="https://task-flow-employee-task-manager.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-meta text-[#aaa398] transition-colors duration-150 hover:text-[#e29443] shrink-0"
                >
                  <span>Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
