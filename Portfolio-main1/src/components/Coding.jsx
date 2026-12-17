import { ExternalLink } from "lucide-react";

import { SectionWrapper } from "../hoc";
import { CodingProfile } from "../constants";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const PLATFORM_COLORS = {
  LeetCode: "#fdba74",
  GeeksForGeeks: "#6ee7b7",
  Codolio: "#d8b4fe",
  CodeChef: "#e0b394",
};

/* One tile per number a platform has. */
const toStats = (achievements) =>
  achievements.flatMap(({ problem, activeDays, Rank }) =>
    [
      problem && { value: problem, label: "Problems solved" },
      activeDays && { value: activeDays, label: "Active days" },
      Rank && { value: parseInt(Rank, 10), label: Rank.replace(/^\d+\s*\(|\)$/g, "") },
    ].filter(Boolean)
  );

const ProfileCard = ({ name, username, link, image, achievements = [] }) => (
  <GlassCard className="flex h-full flex-col">
    <div className="card-strip">
      <Tag color={PLATFORM_COLORS[name]}>Coding profile</Tag>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="btn-small">
          Visit <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}
    </div>
    <div className="flex flex-1 flex-col gap-4 p-5">
      <div className="coding-id flex items-center gap-3">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-16 w-24 lg:h-[84px] lg:w-36 shrink-0 rounded-2xl bg-white object-contain p-2 shadow-[0_0_20px_rgba(181,140,255,0.4)]"
        />
        <div className="min-w-0">
          <h3 className="font-display text-[18px] font-bold leading-tight">{name}</h3>
          {username && <p className="truncate font-mono text-[13px] text-muted">@{username}</p>}
        </div>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-3">
        {toStats(achievements).map((stat, _, stats) => (
          <div
            key={stat.label}
            className={`coding-stat ${stats.length === 1 ? "col-span-2" : ""}`}
            style={{ "--accent": PLATFORM_COLORS[name] }}
          >
            <p className="coding-stat__value">{stat.value}</p>
            <p className="coding-stat__label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </GlassCard>
);

const Coding = () => (
  <>
    <SectionHeading eyebrow="Where I compete" title="Coding Platforms" subtitle="My achievements across platforms" />
    <div className="coding-grid mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
      {CodingProfile.map((profile, index) => (
        <Reveal key={profile.name} delay={index * 0.08} className="h-full">
          <ProfileCard {...profile} />
        </Reveal>
      ))}
    </div>
  </>
);

export default SectionWrapper(Coding, "coding");
