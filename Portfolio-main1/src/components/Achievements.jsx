import { Screen, SectionWrapper } from "../hoc";
import { Achievements as achievementList, highlights } from "../constants";
import Carousel from "./Carousel";
import { Colorful, GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const AchievementCard = ({ name, description, date, items }) => (
  <GlassCard className="flex h-full flex-col">
    <div className="card-strip py-3">
      <h3 className="font-display text-[17px] font-bold">{name}</h3>
      {date && <Tag>{date}</Tag>}
    </div>
    <div className="card-media achievement-media h-[300px]">
      <Carousel items={items} autoplay fit="contain" alt={name} />
    </div>
    <p className="flex-1 px-6 py-6 text-[16.5px] leading-[1.8] text-muted">
      <Colorful>{description.trim()}</Colorful>
    </p>
  </GlassCard>
);

const AchievementsSection = () => (
  <>
    {/* These cards are tall on purpose, so they are shrunk very little and may scroll on short screens. */}
    <Screen minZoom={0.85}>
      <SectionHeading eyebrow="Things I've earned" title="My Achievements" subtitle="Certifications & milestones" />
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievementList.map((achievement, i) => (
          <Reveal key={`${achievement.name}-${i}`} delay={i * 0.08} className="h-full">
            <AchievementCard {...achievement} />
          </Reveal>
        ))}
      </div>
    </Screen>

    <Screen>
      <SectionHeading eyebrow="Beyond academics" title="Hackathons & Leadership" className="mt-12 lg:mt-0" />
      <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
        {highlights.map((highlight, i) => (
          <Reveal key={highlight.name} delay={(i % 2) * 0.08} className="h-full">
            <GlassCard className="h-full p-5 sm:p-7">
              <Tag color="var(--gold)">{highlight.tag}</Tag>
              <h4 className="mt-3 font-display text-[19px] font-bold leading-snug">{highlight.name}</h4>
              <p className="mt-2 text-[15.5px] leading-[1.7] text-muted"><Colorful>{highlight.description}</Colorful></p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Screen>
  </>
);

export default SectionWrapper(AchievementsSection, "achievements", { split: true });