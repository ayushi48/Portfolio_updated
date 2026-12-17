import { Children, cloneElement, isValidElement } from "react";

/* Paragraphs stay white; a few single words from this list are coloured. */
const KEYWORDS = new Set(
  `ayushi mesra passionate full-stack full-stack-development scalable responsive user-focused engaging react react.js
  tailwind javascript node.js express.js mongodb redis mern jwt paypal cloudinary gemini judge0 socket.io typescript
  appwrite redux html css three.js pytorch python matlab linux git postman agile wcag ai interfaces intuitive efficient
  maintainable solutions problem-solving algorithms leetcode geeksforgeeks optimized ui/ux accessible performance
  curiosity creativity impactful web e-commerce authentication dashboard chat editor weather password calendar
  portfolio signal embedded topper contributor open-source workshops outreach turnout participation hackathon
  ranked receiver channel analytical discipline reasoning mathematics physics digital meaningful real-time
  developer engineering electronics communication applications experiences expertise frontend backend database
  management integration clean interactions technologies practices logical data structures code journey
  development logic solutions stack student product cart pages products apis users inventory access team
  debugging learning wireless systems channels parameters bug frames school distinction academic performance
  skills students cloud content platform productivity assistant website image online languages submission
  messaging social media reminders timer themes city forecast strength animated 3d visuals mobile testing`
    .split(/\s+/)
);

const COLORS = ["#ff4fa3", "#22d3ee", "#34e89e", "#ffb020", "#b470ff", "#ff7a45"];
const PLAIN_WORDS_BETWEEN = 2; // never colours two neighbouring words, so most of the text stays white

const Colorful = ({ children }) => {
  let sinceColored = PLAIN_WORDS_BETWEEN;
  let color = 0;

  const paint = (text) =>
    text.split(/(\s+)/).map((word, i) => {
      if (!word.trim()) return word;
      const [, before, core, after] = word.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/);
      if (sinceColored < PLAIN_WORDS_BETWEEN || !KEYWORDS.has(core.toLowerCase())) {
        sinceColored += 1;
        return word;
      }
      sinceColored = 0;
      return (
        <span key={i}>
          {before}
          <span className="pop-word" style={{ color: COLORS[color++ % COLORS.length] }}>{core}</span>
          {after}
        </span>
      );
    });

  const walk = (node) =>
    Children.map(node, (child) => {
      if (typeof child === "string") return paint(child);
      if (isValidElement(child)) return cloneElement(child, undefined, walk(child.props.children));
      return child;
    });

  return <>{walk(children)}</>;
};

export default Colorful;
