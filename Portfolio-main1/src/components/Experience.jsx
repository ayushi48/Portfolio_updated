import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { GlassCard, Reveal, SectionHeading } from "./ui";

/* Cards alternate sides of a centre line on desktop, and stack to the right of it on small screens. */
const ExperienceItem = ({ title, company_name, location, icon, date, points }) => (
  <li className="career__item">
    <div className="career__logo">
      <img src={icon} alt={`${company_name} logo`} />
    </div>

    <Reveal className="career__card">
      <GlassCard className="p-5 sm:p-7">
        <h3 className="font-display text-[18px] font-bold leading-snug text-white sm:text-[22px]">{title}</h3>
        <p className="mt-1 text-[14.5px] text-violet-200/80 sm:text-[16px]">{company_name} · {location}</p>
        <p className="mt-2 text-[13px] font-medium text-yellow-200 lg:hidden">{date}</p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[14.5px] leading-[1.75] text-muted marker:text-pink-300 sm:text-[15.5px]">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </GlassCard>
    </Reveal>

    <p className="career__date">{date}</p>
  </li>
);

const Experience = () => (
  <>
    <SectionHeading
      eyebrow="Learning, building, and growing"
      title="What I've Worked On So Far"
      align="center"
      className="mb-12"
    />
    <ol className="career">
      {experiences.map((experience) => (
        <ExperienceItem key={experience.company_name} {...experience} />
      ))}
    </ol>
  </>
);

export default SectionWrapper(Experience, "experience");
