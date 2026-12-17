import Tilt from "react-parallax-tilt";
import { Download } from "lucide-react";

import avatar from "../assets/avatar.jpg";
import { services, profile } from "../constants";
import { Screen, SectionWrapper } from "../hoc";
import { Colorful, GlassCard, Reveal, SectionHeading, SocialLinks, Tag } from "./ui";

const KEY_SKILLS = [
  "React", "Tailwind CSS", "JavaScript", "HTML", "CSS", "Node.js", "REST APIs",
  "MongoDB", "Git", "Responsive Web Design", "UI/UX Design Principles",
];

const Hl = ({ children }) => <>{children}</>;

const ServiceCard = ({ index, title, icon, badge }) => (
  <Reveal delay={index * 0.08} className="h-full">
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} transitionSpeed={700} className="h-full">
      <GlassCard className="flex h-full flex-col items-center gap-3 p-6 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-violet-400/15 ring-1 ring-violet-300/30">
          <img src={icon} alt="" className="h-12 w-12 object-contain" />
        </div>
        <h3 className="font-display text-[18px] font-bold leading-snug text-white">{title}</h3>
        {badge && (
          <div className="flex flex-wrap justify-center gap-1.5">
            {badge.split(", ").map((item) => <Tag key={item}>{item}</Tag>)}
          </div>
        )}
      </GlassCard>
    </Tilt>
  </Reveal>
);

const About = () => (
  <>
    <Screen>
    <SectionHeading eyebrow="Introduction" title="Behind the Screen." />
    <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div>
        <Reveal delay={0.1} className="about-text space-y-4 text-[16px] leading-[1.8] text-muted sm:text-[17px]">
        <Colorful>
          <p>
            Hi, I'm <Hl>Ayushi Kumari</Hl> — a <Hl>passionate full-stack web developer</Hl> and a
            final-year Electronics and Communication Engineering student at <Hl>BIT Mesra</Hl>. I
            specialize in <Hl>building scalable, responsive, and user-focused web applications</Hl> that
            deliver meaningful and engaging digital experiences. My expertise spans frontend development
            with <Hl>React and Tailwind CSS</Hl>, along with backend fundamentals, database management,
            and API integration.
          </p>
          <p>
            I enjoy crafting clean, well-structured interfaces, designing smooth user interactions, and
            developing applications that feel <Hl>intuitive, efficient, and easy to use</Hl>. I
            continuously refine code quality, experiment with modern web technologies, and follow best
            practices to build <Hl>scalable and maintainable solutions</Hl>.
          </p>
          <p>
            Alongside web development, I actively strengthen my <Hl>problem-solving and logical
            reasoning</Hl> by practicing <Hl>Data Structures and Algorithms</Hl>. Driven by curiosity,
            creativity, and continuous learning, I strive to solve real-world problems through
            thoughtful and impactful code.
          </p>
        </Colorful>
        </Reveal>

        <Reveal delay={0.15} className="mt-5">
          <p className="mb-2 text-[14px] font-semibold text-white">Key Skills &amp; Technologies</p>
          <div className="flex flex-wrap gap-2">
            {KEY_SKILLS.map((skill) => <Tag key={skill}>{skill}</Tag>)}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-6 flex flex-wrap items-center gap-3">
          <a href={profile.resumeLink} download className="btn-primary">
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
          <SocialLinks />
        </Reveal>
      </div>

      <Reveal delay={0.15} className="hidden lg:block">
        <div className="rounded-[26px] p-[3px] shadow-[0_0_50px_rgba(145,94,255,0.45)]" style={{ background: "var(--grad-brand)" }}>
          <img
            src={avatar}
            alt="Portrait of Ayushi"
            className="w-full select-none rounded-[23px] object-cover"
          />
        </div>
      </Reveal>
    </div>

    </Screen>

    <Screen>
    <SectionHeading eyebrow="My roles" title="What I Do" className="mt-12 lg:mt-0" />
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>
    </Screen>
  </>
);

export default SectionWrapper(About, "about", { split: true });
