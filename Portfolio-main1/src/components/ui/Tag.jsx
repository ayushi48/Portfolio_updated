/* Small colored label. `color` is any CSS color and defaults to the theme violet. */
const Tag = ({ children, color }) => (
  <span className="tag" style={color ? { "--tag": color } : undefined}>
    {children}
  </span>
);

export default Tag;
