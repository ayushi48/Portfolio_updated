import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { navLinks } from "../constants";
import { logo_sk, menu, close } from "../assets";
import useActiveSection from "../utils/useActiveSection";

const OpenToWork = ({ onClick }) => (
  <a href="#contact" onClick={onClick} className="open-to-work">
    <span className="open-to-work__dot" aria-hidden="true" />
    open to work
  </a>
);

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = useMemo(() => navLinks.map((nav) => nav.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="w-full flex justify-center">
      <div className={`px-5 sm:px-10 w-full flex items-center py-3 fixed top-0 z-20 transition-colors duration-300 ${scrolled ? "bg-[#0b0518]/80 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">

          {/* ── Logo ── */}
          <Link
            to="/"
            className="group flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo(0, 0)}
          >
            <img
              src={logo_sk}
              alt="logo"
              className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <p className="text-white text-[18px] font-bold flex items-center uppercase whitespace-nowrap">
              Ayushi&nbsp;
              <span className="sm:inline hidden text-secondary font-medium ml-1">
                | MERN DEVELOPER
              </span>
            </p>
          </Link>

          {/* ── Desktop nav ── */}
          <ul className="list-none hidden min-[1150px]:flex flex-row gap-3 items-center">
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  aria-current={activeId === nav.id ? "true" : undefined}
                  className={`nav-link ${activeId === nav.id ? "nav-link--active" : ""}`}
                >
                  {nav.title}
                </a>
              </li>
            ))}
            <li>
              <OpenToWork />
            </li>
          </ul>

          {/* ── Mobile menu ── */}
          <div className="min-[1150px]:hidden flex flex-1 justify-end items-center">
            <button
              type="button"
              onClick={() => setToggle(!toggle)}
              aria-expanded={toggle}
              aria-label={toggle ? "Close menu" : "Open menu"}
            >
              <img src={toggle ? close : menu} alt="menu" className="w-[28px] h-[28px] object-contain" />
            </button>

            <div className={`${toggle ? "flex" : "hidden"} mobile-menu max-h-[calc(100vh-80px)] overflow-y-auto`}>
              <ul className="list-none flex justify-end items-start flex-1 flex-col gap-3">
                {navLinks.map((nav) => (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={() => setToggle(false)}
                      className={`font-medium text-[16px] ${activeId === nav.id ? "text-yellow-200" : "text-muted"}`}
                    >
                      {nav.title}
                    </a>
                  </li>
                ))}
                <li>
                  <OpenToWork onClick={() => setToggle(false)} />
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
