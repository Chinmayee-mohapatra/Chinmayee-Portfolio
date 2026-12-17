import React from "react";
import experience from "../utils/experience.json";

const Experience = () => {
  return (
    <>
      <h2 id="experience-title" className="section-title">
        Experience
      </h2>
      <div>
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
            {experience.role}, {experience.company}
          </h3>
          <p className="text-slate">
            {experience.period}, {experience.location}
          </p>
        </div>

        <ul className="mt-8 divide-y divide-line border-y border-line">
          {experience.highlights?.map((item) => (
            <li
              key={item.title}
              className="grid gap-1 py-5 md:grid-cols-[15rem_1fr] md:gap-8"
            >
              <p className="font-medium text-ink">{item.title}</p>
              <p className="text-slate">{item.detail}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-prose text-slate">
          <span className="font-medium text-ink">Tools: </span>
          {experience.tech?.join(", ")}
        </p>

        <div className="mt-8">
          <h4 className="font-medium text-ink">Certifications and awards</h4>
          <ul className="mt-2 space-y-1 text-slate">
            {experience.certifications?.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Experience;
