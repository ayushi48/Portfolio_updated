import { useState } from "react";
import { Braces, ChevronDown, FileCode2, GitBranch } from "lucide-react";

import { SectionWrapper } from "../hoc";
import {
  Achievements, CodingProfile, certificationsData, educationData,
  experiences, features, highlights, profile, projects, services, skillGroups, techStack,
} from "../constants";
import { Reveal, SectionHeading } from "./ui";

/* ── Files shown in the editor. Their content comes from constants/, so edits there show up here. ── */
const FILES = [
  {
    name: "about.js",
    variable: "developer",
    data: {
      name: profile.name,
      role: "MERN Stack Developer",
      college: educationData[0].school,
      degree: educationData[0].degree,
      cgpa: educationData[0].score,
      focus: services.map((service) => service.title),
      openToWork: true,
    },
  },
  {
    name: "education.json",
    data: educationData.map(({ degree, school, location, period, score, scoreLabel, detail }) => ({
      degree, school, location, period, [scoreLabel.toLowerCase()]: score, detail,
    })),
  },
  {
    name: "experience.js",
    variable: "experience",
    data: experiences.map(({ title, company_name, location, date, points }) => ({
      title, company: company_name, location, date, details: points,
    })),
  },
  {
    name: "skills.js",
    variable: "skills",
    data: {
      ...Object.fromEntries(
        techStack.map(({ id, items }) => [id, items.map((tech) => tech.name)]),
      ),
      coreSubjects: skillGroups[0].items,
    },
  },
  {
    name: "projects.js",
    variable: "projects",
    data: projects
      .filter((project) => project.type === "web" || features.aiProjects)
      .map(({ name, tags, link, source_code_link }) => ({
        name, stack: tags.map((tag) => tag.name), live: link, source: source_code_link,
      })),
  },
  {
    name: "certifications.json",
    data: certificationsData.map(({ title, platform, issuer, date, topics }) => ({
      title, platform, issuer, date, topics,
    })),
  },
  {
    name: "achievements.js",
    variable: "achievements",
    data: [
      ...Achievements.map(({ name, description, date }) => ({
        name, title: description.split(":")[0].trim(), date,
      })),
      ...highlights.map(({ name, description }) => ({ name, details: description })),
    ],
  },
  {
    name: "coding.js",
    variable: "codingProfiles",
    data: CodingProfile.map(({ name, link, achievements: [stats] }) => ({
      platform: name,
      ...(stats.problem && { problemsSolved: Number(stats.problem) }),
      ...(stats.Rank && { rank: stats.Rank }),
      ...(link && { url: link }),
    })),
  },
  {
    name: "contact.js",
    variable: "contact",
    data: Object.fromEntries(profile.socials.map(({ label, link }) => [label.toLowerCase(), link])),
  },
];

/* ── Turns a value into syntax-coloured lines: { indent, tokens: [[type, text], ...] } ── */
const INLINE_LIMIT = 60;
const literal = (value) => [typeof value === "string" ? "string" : "number", JSON.stringify(value)];

const toLines = (value, isJson, indent = 0, before = [], after = []) => {
  if (value === null || typeof value !== "object") {
    return [{ indent, tokens: [...before, literal(value), ...after] }];
  }

  const isArray = Array.isArray(value);
  const [open, close] = isArray ? "[]" : "{}";
  const isFlat = isArray && value.every((item) => typeof item !== "object");

  if (isFlat && value.length > 1 && JSON.stringify(value).length <= INLINE_LIMIT) {
    const items = value.flatMap((item, i) => (i ? [["punct", ", "], literal(item)] : [literal(item)]));
    return [{ indent, tokens: [...before, ["punct", open], ...items, ["punct", close], ...after] }];
  }

  const entries = Object.entries(value);
  return [
    { indent, tokens: [...before, ["punct", open]] },
    ...entries.flatMap(([key, item], i) =>
      toLines(
        item,
        isJson,
        indent + 1,
        isArray ? [] : [["key", isJson ? `"${key}"` : key], ["punct", ": "]],
        i < entries.length - 1 || !isJson ? [["punct", ","]] : []
      )
    ),
    { indent, tokens: [["punct", close], ...after] },
  ];
};

const buildFile = ({ name, variable, data }) => {
  const isJson = name.endsWith(".json");
  const lines = isJson
    ? toLines(data, true)
    : [
        ...toLines(
          data, false, 0,
          [["keyword", "const "], ["variable", variable], ["punct", " = "]],
          [["punct", ";"]]
        ),
        { indent: 0, tokens: [] },
        { indent: 0, tokens: [["keyword", "export default "], ["variable", variable], ["punct", ";"]] },
      ];
  return { name, isJson, lines };
};

const EDITOR_FILES = FILES.map(buildFile);

const Token = ({ type, text }) => {
  const url = type === "string" && text.startsWith('"http') ? JSON.parse(text) : null;
  if (!url) return <span className={`code-${type}`}>{text}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="code-string code-link">
      {text}
    </a>
  );
};

const FileIcon = ({ isJson }) =>
  isJson
    ? <Braces size={14} className="shrink-0 text-violet-300" aria-hidden="true" />
    : <FileCode2 size={14} className="shrink-0 text-yellow-200" aria-hidden="true" />;

const CodeProfile = () => {
  const [activeName, setActiveName] = useState(EDITOR_FILES[0].name);
  const file = EDITOR_FILES.find(({ name }) => name === activeName);

  const renderFileButtons = (className) =>
    EDITOR_FILES.map(({ name, isJson }) => (
      <button
        key={name}
        type="button"
        onClick={() => setActiveName(name)}
        aria-pressed={name === activeName}
        className={`${className} ${name === activeName ? `${className}--active` : ""}`}
      >
        <FileIcon isJson={isJson} />
        {name}
      </button>
    ));

  return (
    <>
      <SectionHeading
        eyebrow="Read me like code"
        title="Developer Profile"
        subtitle="Open a file to explore my education, skills, projects and more."
        className="mb-8"
      />

      <Reveal delay={0.1}>
        <div className="code-editor hero-mono">
          <div className="code-editor__titlebar">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate">{file.name} — ayushi-portfolio</span>
          </div>

          <div className="md:grid md:grid-cols-[220px_minmax(0,1fr)]">
            <div className="code-editor__sidebar">
              <p className="px-4 pb-2 text-[11px] uppercase tracking-widest">Explorer</p>
              <p className="flex items-center gap-1 px-3 pb-1 text-[12.5px] font-bold text-white">
                <ChevronDown size={14} aria-hidden="true" /> ayushi-portfolio
              </p>
              {renderFileButtons("code-file")}
            </div>

            <div className="min-w-0">
              {/* Small screens have no sidebar, so the files become scrollable tabs. */}
              <div className="code-editor__tabs md:hidden">{renderFileButtons("code-tab")}</div>
              <div className="code-editor__tabs hidden md:flex">
                <span className="code-tab code-tab--active">
                  <FileIcon isJson={file.isJson} />
                  {file.name}
                </span>
              </div>

              {/* The key restarts the line animation and scroll position for each file. */}
              <div key={file.name} className="code-editor__body" tabIndex={0} role="region" aria-label={file.name}>
                {file.lines.map(({ indent, tokens }, i) => (
                  <div key={i} className="code-line" style={{ animationDelay: `${Math.min(i * 25, 700)}ms` }}>
                    <span className="code-line__number" aria-hidden="true">{i + 1}</span>
                    <code className="code-line__text" style={{ paddingLeft: `${indent * 2}ch` }}>
                      {tokens.map(([type, text], t) => <Token key={t} type={type} text={text} />)}
                      {i === file.lines.length - 1 && <span className="code-cursor" aria-hidden="true" />}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="code-editor__status">
            <span className="flex items-center gap-1.5"><GitBranch size={12} aria-hidden="true" /> main</span>
            <span className="ml-auto">{file.lines.length} lines</span>
            <span className="hidden sm:inline">UTF-8</span>
            <span>{file.isJson ? "JSON" : "JavaScript"}</span>
          </div>
        </div>
      </Reveal>
    </>
  );
};

export default SectionWrapper(CodeProfile, "profile");
