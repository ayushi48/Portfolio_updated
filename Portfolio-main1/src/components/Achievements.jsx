import { SectionWrapper } from "../hoc";
import { Achievements as achievementList, highlights } from "../constants";
import Carousel from "./Carousel";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const AchievementCard = ({ name, description, date, items }) => (
  <GlassCard className="flex h-full flex-col">
    <div className="card-strip">
      <span className="font-display text-[15px] font-bold text-white">{name}</span>
      {date && <Tag>{date}</Tag>}
    </div>
    <div className="card-media h-[260px]">
      <Carousel items={items} autoplay fit="contain" alt={name} />
    </div>
    <p className="flex-1 p-5 text-[14px] leading-[1.7] text-muted">{description.trim()}</p>
  </GlassCard>
);

const AchievementsSection = () => (
  <>
    <SectionHeading eyebrow="Things I've earned" title="My Achievements" subtitle="Certifications & milestones" />
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {achievementList.map((achievement, i) => (
        <Reveal key={`${achievement.name}-${i}`} delay={i * 0.08} className="h-full">
          <AchievementCard {...achievement} />
        </Reveal>
      ))}
    </div>

    <SectionHeading title="Hackathons & Leadership" level={3} className="mt-12" />
    <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
      {highlights.map((highlight, i) => (
        <Reveal key={highlight.name} delay={(i % 2) * 0.08} className="h-full">
          <GlassCard className="h-full p-5 sm:p-6">
            <Tag color="var(--gold)">{highlight.tag}</Tag>
            <h4 className="mt-3 font-display text-[17px] font-bold leading-snug text-white">{highlight.name}</h4>
            <p className="mt-2 text-[14px] leading-[1.7] text-muted">{highlight.description}</p>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  </>
);

export default SectionWrapper(AchievementsSection, "achievements");
