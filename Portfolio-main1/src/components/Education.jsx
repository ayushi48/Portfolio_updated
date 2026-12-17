import { SectionWrapper } from "../hoc";
import { educationData } from "../constants";
import { Colorful, GlassCard, SectionHeading, Tag, Timeline } from "./ui";

const EducationCard = ({ period, degree, school, location, score, scoreLabel, status, detail }) => (
  <GlassCard className="p-5 sm:p-6">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0 flex-1 basis-64">
        <Tag color={status === "ongoing" ? "var(--green)" : "#c4b5fd"}>{period}</Tag>
        <h3 className="mt-3 font-display text-[18px] font-bold leading-snug text-white sm:text-[20px]">{degree}</h3>
        <p className="mt-1 text-[14px] text-muted">{school} · {location}</p>
        <p className="mt-2 text-[14px] text-violet-200/90"><Colorful>{detail}</Colorful></p>
      </div>
      <div className="stat-tile text-center">
        <p className="font-display text-[20px] font-bold text-yellow-200 whitespace-nowrap">{score}</p>
        <p className="text-[11.5px] text-violet-200/75">{scoreLabel}</p>
      </div>
    </div>
  </GlassCard>
);

const Education = () => (
  <>
    <SectionHeading eyebrow="My academic journey" title="Education" className="mb-8" />
    <Timeline
      items={educationData}
      getColor={(edu) => (edu.status === "ongoing" ? "var(--green)" : "var(--gold)")}
      renderItem={(edu) => <EducationCard {...edu} />}
    />
  </>
);

export default SectionWrapper(Education, "education");
