import React from "react";

const AboutMe = () => {
  return (
    <>
      <h2 id="about-title" className="section-title">
        About
      </h2>
      <div className="max-w-prose space-y-5">
        <p className="text-xl leading-relaxed text-ink">
          I am Chinmayee Mohapatra, a Software Engineer at ServiceNow since July
          2024. I own customer-facing and internal products, from high-volume
          Kafka integrations to a consumption reporting dashboard and
          Claude-powered tools that bring AI into everyday workflows.
        </p>
        <p className="text-slate">
          I work with JavaScript, Node.js, the ServiceNow Platform, Kafka,
          Claude Skills and MCP, and on the frontend with ReactJS, Redux
          Toolkit, and Tailwind CSS.
        </p>
        <p className="text-slate">
          <span className="font-medium text-ink">
            Platform, Integrations &amp; AI.
          </span>{" "}
          Building integrations, dashboards, and AI tooling on the ServiceNow
          platform, along with high-quality, responsive web applications in
          React. I am always happy to go the extra mile to ensure that projects
          are successful.
        </p>
      </div>
    </>
  );
};

export default AboutMe;
