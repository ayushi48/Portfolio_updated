import {
  Binary, Boxes, Brain, BrainCircuit, Bug, Cloud, Code2, Cpu, Database, Eye, Flame, Gauge,
  GitBranch, GitPullRequest, KeyRound, Layers, Leaf, Network, Repeat, Route, Send, Server,
  ShieldCheck, Sigma, Terminal, TrendingUp, Triangle, Users, Webhook, Workflow, Wrench, Zap,
} from "lucide-react";

import { Screen, SectionWrapper } from "../hoc";
import { techStack, skillGroups } from "../constants";
import { GlassCard, Reveal, SectionHeading } from "./ui";

const TechGroup = ({ title, items }) => (
  <div>
    <SectionHeading title={title} level={3} align="center" />
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {items.map((technology, index) => (
        <Reveal key={technology.name} delay={index * 0.04}>
          <GlassCard className="tech-tile flex h-full w-[122px] flex-col items-center gap-1 px-1.5 pb-4 pt-2">
            <div className="tech-icon my-2 grid h-[76px] w-[76px] place-items-center rounded-full bg-[#f1ecff] shadow-[0_0_18px_rgba(181,140,255,0.45)]">
              <img src={technology.mobileIcon ?? technology.icon} alt="" loading="lazy" className="h-12 w-12 object-contain" />
            </div>
            <p className="text-center text-[13.5px] font-medium text-white">{technology.name}</p>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  </div>
);

/* Colour and header icon for each card in constants/skillGroups. */
const GROUP_STYLES = {
  "Core CS Subjects": { color: "#d8b4fe", icon: Cpu },
  "AI & Deep Learning": { color: "#ff9ec7", icon: BrainCircuit },
  "Backend & Security": { color: "#6ee7b7", icon: ShieldCheck },
  "Tools & Practices": { color: "#ffd76a", icon: Wrench },
};

const SKILL_ICONS = {
  "Data Structures & Algorithms": Binary, "Object-Oriented Programming": Boxes,
  "Operating Systems": Cpu, DBMS: Database, "Computer Networks": Network,
  "Algorithm Design": Route, "Complexity Analysis": Gauge,
  "Deep Learning": Brain, PyTorch: Flame, TensorFlow: Workflow, Keras: Layers, OpenCV: Eye, MATLAB: Sigma,
  "REST APIs": Webhook, "JWT Authentication": KeyRound, "Role-Based Access Control": Users,
  Mongoose: Leaf, "Redis Caching": Zap, "Performance Optimization": TrendingUp, "Scalable Systems": Server,
  "GitHub Actions (CI/CD)": GitBranch, Postman: Send, Linux: Terminal, Vercel: Triangle, Render: Cloud,
  "VS Code": Code2, Agile: Repeat, "Code Review": GitPullRequest, Debugging: Bug,
};

const SkillCard = ({ title, subtitle, items }) => {
  const { color, icon: GroupIcon } = GROUP_STYLES[title] ?? GROUP_STYLES["Core CS Subjects"];

  return (
    <GlassCard className="h-full">
      <div className="skill-card h-full p-5 sm:p-6" style={{ "--accent": color }}>
        <GroupIcon className="skill-card__watermark" aria-hidden="true" />
        <div className="flex items-center gap-3.5">
          <span className="skill-card__icon"><GroupIcon size={24} aria-hidden="true" /></span>
          <div>
            <h4 className="font-display text-[19px] font-bold leading-tight text-white">{title}</h4>
            <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
          </div>
        </div>
        <ul className="skill-chips mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = SKILL_ICONS[item] ?? Code2;
            return (
              <li key={item} className="skill-chip">
                <Icon size={15} aria-hidden="true" /> {item}
              </li>
            );
          })}
        </ul>
      </div>
    </GlassCard>
  );
};

const Tech = () => (
  <>
    <Screen>
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow="What I build with" title="Technology Stack" align="center" />
        {techStack.map((group) => (
          <TechGroup key={group.id} title={group.title} items={group.items} />
        ))}
      </div>
    </Screen>

    <Screen>
      <SectionHeading eyebrow="Beyond the stack" title="Core CS & More" align="center" className="mt-12 lg:mt-0" />
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08} className="h-full">
            <SkillCard {...group} />
          </Reveal>
        ))}
      </div>
    </Screen>
  </>
);

export default SectionWrapper(Tech, "tech", { split: true });
