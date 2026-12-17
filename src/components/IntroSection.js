import React from "react";
import PORTRAIT from "../assests/self-image.jpg";

const IntroSection = () => {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-page items-end gap-12 px-6 pb-16 pt-16 md:grid-cols-[1fr_16rem] md:px-10 md:pb-24 md:pt-28"
    >
      <div>
        <h1 className="name-reveal font-display text-[3.25rem] font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl md:text-[6.5rem]">
          Chinmayee
          <br />
          Mohapatra
        </h1>
        <p className="mt-8 text-xl font-medium text-ink md:text-2xl">
          Software Engineer at ServiceNow, Hyderabad
        </p>
        <p className="mt-4 max-w-prose text-slate">
          Software Engineer at ServiceNow with 2+ years of experience building
          customer-facing and internal products, Kafka integrations, and
          Claude-powered AI tooling.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <li>
            <a href="mailto:mohachinmayee@gmail.com">Email</a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/chinmayee-mohapatra-72b821177"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://github.com/Chinmayee-mohapatra"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <img
        src={PORTRAIT}
        alt="Portrait of Chinmayee Mohapatra"
        className="aspect-[4/5] w-48 rounded-md object-cover md:w-full"
      />
    </section>
  );
};

export default IntroSection;
