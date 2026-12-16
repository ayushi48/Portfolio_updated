import Reveal from "./Reveal";

/* Vertical timeline. `renderItem` draws each entry, and `getColor` sets its dot color. */
const Timeline = ({ items, renderItem, getColor }) => (
  <ol className="timeline">
    {items.map((item, i) => (
      <li key={i} className="timeline__item" style={getColor ? { "--dot": getColor(item) } : undefined}>
        <Reveal delay={i * 0.08}>{renderItem(item, i)}</Reveal>
      </li>
    ))}
  </ol>
);

export default Timeline;
