import React from "react";
import experience from "../utils/experience.json";

const Experience = () => {
  return (
    <div className="bg-light-violet flex flex-col items-center gap-14 text-white px-10 py-20">
      <div className="w-1/7">
        <h1 className="text-4xl">
          Work <span className="text-orange-200">Experience</span>
        </h1>
        <div className="border-b-2 border-white"></div>
      </div>

      <div className="w-full md:w-[80%] flex flex-col gap-8">
        {/* Role */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-1">
          <h2 className="text-2xl md:text-3xl">
            {experience.role}{" "}
            <span className="text-orange-200">@ {experience.company}</span>
          </h2>
          <p className="text-base md:text-lg">
            {experience.period} | {experience.location}
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experience.highlights?.map((item) => (
            <div
              key={item.title}
              className="bg-white text-black rounded-lg p-6 shadow-purple-700 shadow-[5px_5px_0px_0px_rgba(109,40,217)] hover:scale-105 duration-300"
            >
              <h3 className="text-xl font-semibold text-purple-700">
                {item.title}
              </h3>
              <p className="mt-2 text-justify">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Tech */}
        <div className="flex flex-wrap gap-2">
          {experience.tech?.map((tech) => (
            <span
              key={tech}
              className="bg-orange-200 text-black text-sm font-semibold rounded-full px-4 py-1"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Certifications */}
        <ul className="list-disc list-inside space-y-1">
          {experience.certifications?.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Experience;
