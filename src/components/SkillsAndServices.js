import React from "react";
import SERVICE from "../assests/laptop-code.svg";
import skillsData from "../utils/skills.json";

const SkillsAndServices = () => {
  return (
    <div className="flex flex-col items-center gap-14 bg-purple-700 text-white px-10 py-20">
      <div className="w-1/7">
        <h1 className="text-4xl">
          Services & <span className="text-orange-200">Skills</span>
        </h1>
        <div className="border-b-2 border-white"></div>
      </div>
      <div className="flex justify-between">
        {/* Services */}
        <div className=" w-[30%] flex flex-col gap-4 py-4 items-center rounded-lg bg-white text-black">
          <div>
            <img src={SERVICE} alt="laptop" />
          </div>
          <h2 className="text-black font-semibold text-xl">
            Platform, Integrations & AI
          </h2>
          <p className="w-[70%] text-justify">
            Building integrations, dashboards, and AI tooling on the
            ServiceNow platform, along with high-quality, responsive web
            applications in React. I am always happy to go the extra mile to
            ensure that projects are successful.
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-col justify-around gap-6 w-[65%]">
          {skillsData?.map((group) => (
            <div key={group.category} className="w-full flex flex-col gap-2">
              <p className="font-semibold text-lg">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-orange-200 text-black text-sm font-semibold rounded-full px-4 py-1"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsAndServices;
