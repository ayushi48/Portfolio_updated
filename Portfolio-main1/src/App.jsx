import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Education, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import CodeProfile from "./components/CodeProfile";
import Coding from "./components/Coding";
import { BackToTop, Footer, ScrollProgress, SiteBackground } from "./components/ui";
import { sectionConfig } from "./constants/site";

// Order and visibility come from sectionConfig in constants/site.js.
const SECTION_COMPONENTS = {
  about: About,
  profile: CodeProfile,
  education: Education,
  experience: Experience,
  tech: Tech,
  work: Works,
  certifications: Certifications,
  achievements: Achievements,
  coding: Coding,
  contact: Contact,
};

const App = () => (
  <BrowserRouter>
    <div className="relative z-0 bg-[#06030f]">
      <SiteBackground />
      <StarsCanvas />
      <ScrollProgress />
      <Navbar />
      <Hero />
      {sectionConfig
        .filter((section) => section.enabled)
        .map(({ id }) => {
          const Section = SECTION_COMPONENTS[id];
          return <Section key={id} />;
        })}
      <Footer />
      <BackToTop />
    </div>
  </BrowserRouter>
);

export default App;
