import React from "react";
import Resume from "../assests/Chinmayee_Mohapatra_RESUME.pdf";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-4 md:px-10">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-ink hover:no-underline"
        >
          Chinmayee Mohapatra
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-8 text-sm font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-slate hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={Resume}
          download="Chinmayee_Mohapatra_RESUME"
          className="rounded-md border border-ink px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-white hover:no-underline"
        >
          Download CV
        </a>
      </div>
    </header>
  );
};

export default Header;
