import { ExternalLink, Github } from "lucide-react";

import { SectionWrapper } from "../hoc";
import { features, projects } from "../constants";
import Carousel from "./Carousel";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const CATEGORY_LABELS = ["AI PLATFORM", "FULL STACK", "E-COMMERCE", "PORTFOLIO", "WEB APP"];

const TAG_COLORS = {
  "blue-text-gradient": "#7dd3fc",
  "green-text-gradient": "#6ee7b7",
  "pink-text-gradient": "#ff9ec7",
  "yellow-text-gradient": "#ffd76a",
  "orange-text-gradient": "#fdba74",
};

const Hl = ({ children }) => <span className="text-highlight">{children}</span>;

const ProjectCard = ({ name, description, tags, item, link, source_code_link, status, category }) => (
  <GlassCard className="flex h-full flex-col">
    <div className="card-media h-[210px]">
      <Carousel items={item} autoplay alt={name} />
      <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-violet-100">
        {category}
      </span>
      <a
        href={source_code_link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} source code on GitHub`}
        className="icon-link absolute right-3 top-3 bg-black/70"
      >
        <Github size={18} aria-hidden="true" />
      </a>
    </div>

    <div className="card-strip">
      <Tag color={status ? "var(--green)" : "var(--gold)"}>{status ? "Completed" : "Ongoing"}</Tag>
      <a href={link} target="_blank" rel="noopener noreferrer" className="btn-small">
        Live demo <ExternalLink size={13} aria-hidden="true" />
      </a>
    </div>

    <div className="flex flex-1 flex-col gap-3 p-5">
      <h3 className="break-words font-display text-[19px] font-bold leading-tight text-white">{name}</h3>
      <p className="flex-1 text-[14px] leading-[1.7] text-muted">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Tag key={tag.name} color={TAG_COLORS[tag.color]}>#{tag.name.toLowerCase()}</Tag>
        ))}
      </div>
    </div>
  </GlassCard>
);

const ProjectGrid = ({ list }) => (
  <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {list.map((project, i) => (
      <Reveal key={`${project.name}-${i}`} delay={(i % 3) * 0.08} className="h-full">
        <ProjectCard category={project.category ?? CATEGORY_LABELS[i] ?? "PROJECT"} {...project} />
      </Reveal>
    ))}
  </div>
);

const Works = () => {
  const webProjects = projects.filter((p) => !p.type || p.type === "web");
  const aiProjects = projects.filter((p) => p.type === "ml");

  return (
    <>
      <SectionHeading eyebrow="My work" title="From Logic to Life" />

      <Reveal delay={0.1} className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 text-[16px] leading-[1.8] text-muted lg:grid-cols-2">
        <p>
          I'm <Hl>Ayushi Kumari</Hl>, a final-year B.Tech student in Electronics and Communication
          Engineering at BIT Mesra, with a strong focus on building scalable and efficient web applications.
        </p>
        <p>
          My journey into <Hl>full-stack development</Hl> is fueled by a passion for transforming logic
          into real-world solutions. I enjoy working across the stack — from crafting responsive interfaces
          using <Hl>HTML, CSS, Tailwind CSS, JavaScript, and React</Hl> to building reliable backend systems
          with <Hl>Node.js, Express.js, and MongoDB</Hl>.
        </p>
        <p>
          Alongside development, I consistently sharpen problem-solving skills by practicing <Hl>Data
          Structures and Algorithms</Hl> on <Hl>LeetCode and GeeksforGeeks</Hl>, writing optimized,
          complexity-aware code every day.
        </p>
        <p>
          With a strong interest in <Hl>UI/UX fundamentals</Hl>, I focus on building clean, accessible,
          and user-friendly interfaces while maintaining performance, scalability, and code quality.
        </p>
      </Reveal>

      <SectionHeading title="My Projects" subtitle="Things I've built along the way" level={3} className="mt-12" />
      <ProjectGrid list={webProjects} />

      {features.aiProjects && aiProjects.length > 0 && (
        <>
          <SectionHeading title="AI / DL Projects" subtitle="Experiments in intelligence" level={3} className="mt-12" />
          <ProjectGrid list={aiProjects} />
        </>
      )}
    </>
  );
};

export default SectionWrapper(Works, "work");
