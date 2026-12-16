import { Eye } from "lucide-react";

import { certificationsData } from "../constants";
import { SectionWrapper } from "../hoc";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

const CertCard = ({ cert }) => (
  <GlassCard className="flex h-full flex-col justify-center p-5 sm:p-6">
    <div className="flex flex-wrap items-center gap-4">
      <span className="text-[34px] leading-none" aria-hidden="true">{cert.icon}</span>

      <div className="min-w-0 flex-1 basis-60">
        <p className="text-[12.5px] font-medium text-violet-200">
          {cert.platform}
          {cert.issuer && <span className="text-muted"> · {cert.issuer}</span>}
          {cert.date && <span className="text-muted"> · {cert.date}</span>}
        </p>
        <h3 className="mt-1 font-display text-[18px] font-bold leading-snug text-white sm:text-[20px]">{cert.title}</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cert.topics.map((topic) => <Tag key={topic}>{topic}</Tag>)}
        </div>
      </div>

      {cert.file && (
        <a href={cert.file} target="_blank" rel="noopener noreferrer" className="btn-small">
          <Eye size={14} aria-hidden="true" /> Preview
        </a>
      )}
    </div>
  </GlassCard>
);

const Certifications = () => (
  <>
    <SectionHeading eyebrow="Always learning" title="Certifications" />
    <div className="mt-8 grid grid-cols-1 gap-5 lg:auto-rows-fr lg:grid-cols-2">
      {certificationsData.map((cert, i) => (
        <Reveal key={cert.id} delay={i * 0.08} className="h-full">
          <CertCard cert={cert} />
        </Reveal>
      ))}
    </div>
  </>
);

export default SectionWrapper(Certifications, "certifications");
