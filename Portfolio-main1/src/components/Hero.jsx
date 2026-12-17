import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Typed from "typed.js";
import workspaceImg from "../assets/portrait.jpg";
import { javascript, mongodb, nodejs, reactjs, tailwind, threejs } from "../assets";
import { profile } from "../constants/site";
import { Colorful, SocialLinks } from "./ui";

/* ══════════════════════════════════════════
   Section Config
══════════════════════════════════════════ */
const SECTIONS = [
  {
    id: "about",
    label: "ABOUT",
    emoji: "🧠",
    color: "#a78bfa",
  },
  {
    id: "education",
    label: "EDUCATION",
    emoji: "📚",
    color: "#60a5fa",
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    emoji: "💼",
    color: "#34d399",
  },
  {
    id: "tech",
    label: "SKILLS",
    emoji: "⚡",
    color: "#fbbf24",
  },
  {
    id: "work",
    label: "PROJECTS",
    emoji: "🚀",
    color: "#f472b6",
  },
  {
    id: "certifications",
    label: "CERTS",
    emoji: "🏆",
    color: "#fb923c",
  },
  {
    id: "coding",
    label: "PRO CODER",
    emoji: "💻",
    color: "#22d3ee",
  },
];

/* ══════════════════════════════════════════
   Hero Component
══════════════════════════════════════════ */
const STATS = [
  { value: "8.63",      label: "CGPA at BIT Mesra" },
  { value: "700+",      label: "DSA problems solved" },
  { value: "GSSoC '25", label: "Open-source contributor" },
];

const ORBIT_LOGOS = [
  { src: reactjs,    alt: "React" },
  { src: nodejs,     alt: "Node.js" },
  { src: mongodb,    alt: "MongoDB" },
  { src: threejs,    alt: "Three.js", invert: true }, // the logo is black, so it needs inverting on a dark chip
  { src: tailwind,   alt: "Tailwind CSS" },
  { src: javascript, alt: "JavaScript" },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () => {
  const el = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "Crafting Elegant & Scalable Web Solutions",
        "Full-Stack Developer Turning Ideas into Reality",
        "Building Modern, High-Performance Web Experiences",
        "Code-Driven Solutions with Impact & Purpose",
      ],
      typeSpeed: 45,
      backSpeed: 22,
      backDelay: 1400,
      loop: true,
      cursorChar: "▌",
    });
    return () => typed.destroy();
  }, []);

  return (
    <section className="hero relative w-full min-h-screen mx-auto overflow-hidden flex flex-col px-5 sm:px-10 pt-[76px] pb-6">
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col lg:grid lg:grid-cols-[1.02fr_1fr] lg:gap-8 lg:items-center">
        {/* Intro */}
        <motion.div className="hero-text" variants={stagger} initial="hidden" animate="show">
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-400/10 px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-violet-100"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-300" />
            MERN Stack Developer · BIT Mesra &apos;27
          </motion.p>

          <motion.h1 variants={fadeUp} className="mt-4">
            <span className="hero-display block text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold text-white/90">
              Hi, I&apos;m
            </span>
            <span className="hero-display hero-name font-extrabold">AYUSHI</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="hero-mono mt-3 min-h-[44px] sm:min-h-[24px] text-[13px] sm:text-[14px] font-medium text-violet-300"
          >
            <span className="text-yellow-300">&gt; </span>
            <span ref={el} />
          </motion.p>

          <motion.p variants={fadeUp} className="mt-2 max-w-[520px] text-[15px] sm:text-[17px] leading-relaxed text-[#dfd9ff]">
            <Colorful>Welcome to my digital space, where I craft meaningful web experiences.</Colorful>
          </motion.p>

          <motion.div variants={fadeUp} className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View my work <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={profile.resumeLink} download className="btn-ghost">
              <Download size={16} aria-hidden="true" /> Resume
            </a>
            <SocialLinks />
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 max-w-[560px]">
            {STATS.map(({ value, label }) => (
              <div key={label} className="stat-tile flex flex-col-reverse justify-end">
                <dt className="mt-0.5 text-[10.5px] sm:text-[12px] leading-snug text-violet-200/75">{label}</dt>
                <dd className="hero-display text-[15px] sm:text-[22px] font-bold text-white whitespace-nowrap">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Portrait */}
        <div className="hero-visual">
          <motion.div
            className="hero-visual__portrait"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait">
              <div className="hero-orbit" aria-hidden="true">
                {ORBIT_LOGOS.map(({ src, alt, invert }, i) => (
                  <div
                    key={alt}
                    className="hero-orbit__item"
                    style={{ "--angle": `${(360 / ORBIT_LOGOS.length) * i}deg` }}
                  >
                    <div className="hero-orbit__logo">
                      <img src={src} alt="" style={invert ? { filter: "invert(1)" } : undefined} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="hero-portrait__ring" aria-hidden="true" />
              <img src={workspaceImg} alt="Portrait of Ayushi" className="hero-portrait__img" />
              <span className="hero-online" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section shortcuts on small screens, scroll cue on large ones */}
      <nav aria-label="Portfolio sections" className="relative z-10 w-full max-w-7xl mx-auto mt-6 lg:mt-2">
        <div className="flex flex-wrap justify-center gap-2 lg:hidden">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hero-chip" style={{ "--chip": s.color }}>
              <span aria-hidden="true">{s.emoji}</span> {s.label}
            </a>
          ))}
        </div>
        <a href="#about" aria-label="Scroll to About" className="hidden lg:flex justify-center">
          <div className="w-[30px] h-[54px] rounded-3xl border-2 border-secondary/70 flex justify-center items-start p-1.5">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2.5 h-2.5 rounded-full bg-secondary"
            />
          </div>
        </a>
      </nav>
    </section>
  );
};

export default Hero;
