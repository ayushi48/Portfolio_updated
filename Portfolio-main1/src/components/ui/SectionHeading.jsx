import Colorful from "./Colorful";
import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, subtitle, align = "center", level = 2, className = "" }) => {
  const Heading = `h${level}`;
  const centered = align === "center";

  return (
    <Reveal className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="section-eyebrow">
          <span className="section-eyebrow__dot" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Heading className={`font-display gradient-text ${level === 2 ? "section-title" : "section-subtitle"}`}>
        {title}
      </Heading>
      {subtitle && (
        <p className={`mt-3 text-[15px] sm:text-[17px] leading-relaxed text-muted ${centered ? "mx-auto" : ""} max-w-2xl`}>
          <Colorful>{subtitle}</Colorful>
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
