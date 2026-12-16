import { Github, Instagram, Linkedin, Mail } from "lucide-react";

/* Site-wide settings. Personal links live here so every section stays in sync. */
export const profile = {
  name: "Ayushi Kumari",
  resumeLink: "/Ayushi_Kumari_Resume.pdf",
  socials: [
    { icon: Github,    label: "GitHub",    link: "https://github.com/ayushi48" },
    { icon: Linkedin,  label: "LinkedIn",  link: "https://www.linkedin.com/in/ayushi-kumari48/" },
    { icon: Instagram, label: "Instagram", link: "https://www.instagram.com/ayushikumari9015?igsh=MWYyaml3bGI1MHEwZw==" },
    { icon: Mail,      label: "Email",     link: "https://mail.google.com/mail/?view=cm&to=contact@ayushikumari.me" },
  ],
};

/*
  The page is built from this list.
  - Move a line to reorder a section.
  - Set enabled: false to hide a section and its navbar link.
  - Leave out `nav` to keep a section off the navbar.
*/
export const sectionConfig = [
  { id: "about",          nav: "About",          enabled: true },
  { id: "profile",                               enabled: true },
  { id: "education",      nav: "Education",     enabled: true },
  { id: "experience",     nav: "Experience",     enabled: true },
  { id: "tech",           nav: "Skills",         enabled: true },
  { id: "work",           nav: "Project",        enabled: true },
  { id: "certifications", nav: "Certifications", enabled: true },
  { id: "achievements",                          enabled: true },
  { id: "coding",         nav: "Coding",         enabled: true },
  { id: "contact",        nav: "Contact",        enabled: true },
];

export const features = {
  // Shows the "AI / DL Projects" group in the Projects section.
  aiProjects: false,
};
