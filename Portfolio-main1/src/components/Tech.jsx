import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies, cloud } from "../constants";
import { GlassCard, Reveal, SectionHeading } from "./ui";

const TechGroup = ({ title, items }) => (
  <div>
    <SectionHeading title={title} level={3} align="center" />
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {items.map((technology, index) => (
        <Reveal key={technology.name} delay={index * 0.04}>
          <GlassCard className="flex w-[122px] flex-col items-center gap-1 px-1.5 pb-4 pt-2">
            <BallCanvas icon={technology.icon} mobileIcon={technology.mobileIcon} />
            <p className="text-center text-[13.5px] font-medium capitalize text-white">{technology.name}</p>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  </div>
);

const Tech = () => (
  <div className="flex flex-col gap-12">
    <SectionHeading eyebrow="What I build with" title="Technology Stack" align="center" />
    <TechGroup title="Languages & Frameworks" items={technologies} />
    <TechGroup title="Databases & Tools" items={cloud} />
  </div>
);

export default SectionWrapper(Tech, "tech");
