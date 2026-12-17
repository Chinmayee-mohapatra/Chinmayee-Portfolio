import React from "react";
import AboutMe from "./AboutMe";
import Experience from "./Experience";
import SkillsAndServices from "./SkillsAndServices";
import Portfolio from "./Portfolio";
import Contact from "./Contact";

const AboutSection = () => {
  return (
    <>
      <section id="about" className="section" aria-labelledby="about-title">
        <AboutMe />
      </section>
      <section
        id="experience"
        className="section"
        aria-labelledby="experience-title"
      >
        <Experience />
      </section>
      <section id="skills" className="section" aria-labelledby="skills-title">
        <SkillsAndServices />
      </section>
      <section
        id="projects"
        className="section"
        aria-labelledby="projects-title"
      >
        <Portfolio />
      </section>
      <section id="contact" className="section" aria-labelledby="contact-title">
        <Contact />
      </section>
    </>
  );
};

export default AboutSection;
