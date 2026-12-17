import { experiences } from "../constants";
import { Screen, SectionWrapper } from "../hoc";
import { Colorful, GlassCard, Reveal, SectionHeading } from "./ui";

/* Cards alternate sides of a centre line on desktop, and stack to the right of it on small screens. */
const ExperienceItem = ({ title, company_name, location, icon, date, points, flip }) => (
  <li className={`career__item ${flip ? "career__item--flip" : ""}`}>
    <div className="career__logo">
      <img src={icon} alt={`${company_name} logo`} />
    </div>

    <Reveal className="career__card">
      <GlassCard className="p-5 sm:p-7">
        <h3 className="font-display text-[18px] font-bold leading-snug text-white sm:text-[22px]">{title}</h3>
        <p className="mt-1 text-[14.5px] text-violet-200/80 sm:text-[16px]">{company_name} · {location}</p>
        <p className="mt-2 text-[13px] font-medium text-yellow-200 lg:hidden">{date}</p>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[14.5px] leading-[1.75] text-muted marker:text-pink-300 sm:text-[15.5px]">
          {points.map((point) => <li key={point}><Colorful>{point}</Colorful></li>)}
        </ul>
      </GlassCard>
    </Reveal>

    <p className="career__date">{date}</p>
  </li>
);

/* One internship per screen; the heading sits above the first. */
const Experience = () =>
  experiences.map((experience, i) => (
    <Screen key={experience.company_name}>
      {i === 0 && (
        <SectionHeading
          eyebrow="Learning, building, and growing"
          title="What I've Worked On So Far"
          align="center"
          className="mb-12"
        />
      )}
      <ol className="career">
        <ExperienceItem {...experience} flip={i % 2 === 1} />
      </ol>
    </Screen>
  ));

export default SectionWrapper(Experience, "experience", { split: true });
