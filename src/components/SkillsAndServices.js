import React from "react";
import skillsData from "../utils/skills.json";

const SkillsAndServices = () => {
  return (
    <>
      <h2 id="skills-title" className="section-title">
        Skills
      </h2>
      <dl className="divide-y divide-line border-y border-line">
        {skillsData?.map((group) => (
          <div
            key={group.category}
            className="grid gap-1 py-5 md:grid-cols-[15rem_1fr] md:gap-8"
          >
            <dt className="font-medium text-ink">{group.category}</dt>
            <dd className="text-slate">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </>
  );
};

export default SkillsAndServices;
