import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";

import { Screen, SCREEN_QUERY, SectionWrapper } from "../hoc";
import { features, projects } from "../constants";
import Carousel from "./Carousel";
import { Colorful, GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const TAG_COLORS = {
  "blue-text-gradient": "#7dd3fc",
  "green-text-gradient": "#6ee7b7",
  "pink-text-gradient": "#ff9ec7",
  "yellow-text-gradient": "#ffd76a",
  "orange-text-gradient": "#fdba74",
};

const Hl = ({ children }) => <>{children}</>;

const ProjectCard = ({ name, description, tags, item, link, source_code_link, status, category }) => (
  <GlassCard className="flex h-full flex-col">
    <div className="card-media project-media h-[210px] lg:h-[190px]">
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
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="btn-small">
          Live demo <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}
    </div>

    <div className="project-body flex flex-1 flex-col gap-3 p-5">
      <h3 className="break-words font-display text-[19px] font-bold leading-tight text-white">{name}</h3>
      <p className="flex-1 text-[14px] leading-[1.7] text-muted"><Colorful>{description}</Colorful></p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Tag key={tag.name} color={TAG_COLORS[tag.color]}>#{tag.name.toLowerCase()}</Tag>
        ))}
      </div>
    </div>
  </GlassCard>
);

const PER_PAGE = 3;

/* Big screens show one row at a time so the projects stay on a single screen;
   phones list them all. */
const ProjectGrid = ({ list }) => {
  const [paged, setPaged] = useState(() => window.matchMedia(SCREEN_QUERY).matches);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(SCREEN_QUERY);
    const onChange = (e) => setPaged(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const pages = Math.ceil(list.length / PER_PAGE);
  const visible = paged ? list.slice(page * PER_PAGE, (page + 1) * PER_PAGE) : list;
  const turn = (step) => setPage((current) => (current + step + pages) % pages);

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal key={project.name} delay={(i % 3) * 0.08} className="h-full">
            <ProjectCard category={project.category ?? "PROJECT"} {...project} />
          </Reveal>
        ))}
      </div>

      {paged && pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" className="btn-small" onClick={() => turn(-1)}>
            <ChevronLeft size={15} aria-hidden="true" /> Previous
          </button>
          <span className="font-mono text-[13px] text-muted" aria-live="polite">
            {page + 1} / {pages}
          </span>
          <button type="button" className="btn-small" onClick={() => turn(1)}>
            More projects <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
};

const Works = () => {
  const webProjects = projects.filter((p) => !p.type || p.type === "web");
  const aiProjects = projects.filter((p) => p.type === "ml");

  return (
    <>
      <Screen>
      <SectionHeading eyebrow="My work" title="From Logic to Life" />

      <Reveal delay={0.1} className="work-intro mt-5 grid grid-cols-1 gap-x-10 gap-y-4 text-[16px] leading-[1.8] text-muted lg:grid-cols-2">
        <Colorful>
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
        </Colorful>
      </Reveal>
      </Screen>

      <Screen>
      <SectionHeading eyebrow="Portfolio" title="My Projects" subtitle="Things I've built along the way" className="mt-12 lg:mt-0" />
      <ProjectGrid list={webProjects} />

      {features.aiProjects && aiProjects.length > 0 && (
        <>
          <SectionHeading title="AI / DL Projects" subtitle="Experiments in intelligence" level={3} className="mt-12" />
          <ProjectGrid list={aiProjects} />
        </>
      )}
      </Screen>
    </>
  );
};

export default SectionWrapper(Works, "work", { split: true });
