import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "../../constants/site";
import SocialLinks from "./SocialLinks";

/* Aurora glows and dot grid behind the whole site. */
export const SiteBackground = () => (
  <div className="site-bg" aria-hidden="true">
    <div className="site-bg__grid" />
    <div className="site-bg__aurora site-bg__aurora--violet" />
    <div className="site-bg__aurora site-bg__aurora--pink" />
    <div className="site-bg__aurora site-bg__aurora--gold" />
  </div>
);

/* Gradient bar along the top of the page that fills as you scroll. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
};

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? "back-to-top--visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
};

export const Footer = () => (
  <footer className="relative z-10 border-t border-violet-300/15">
    <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-10">
      <p className="text-[14px] text-muted">
        © {new Date().getFullYear()} <span className="font-semibold text-white">{profile.name}</span>
      </p>
      <SocialLinks />
    </div>
  </footer>
);
