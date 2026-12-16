/* Translucent card with a soft spotlight that follows the cursor. */
const trackCursor = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  card.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

const GlassCard = ({ children, className = "", as: Tag = "div", ...props }) => (
  <Tag className={`glass-card ${className}`} onMouseMove={trackCursor} {...props}>
    {children}
  </Tag>
);

export default GlassCard;
