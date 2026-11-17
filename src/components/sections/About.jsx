import { RevealonScroll } from "../RevealonScroll";

export const About = () => {
  const frontendSkills = [
    "HTML",
    "CSS",
    "Bootstrap",
    "MUI",
    "JavaScript",
    "React",
    "Axios",
    "SignalR",
    "API Integration",
    "Redux Toolkit",
    // "PixiJS",
    // "GSAP",
    "Git",
  ];

  const moreSkills = [
    "Tailwind CSS",
    "TypeScript",
    "Next.js",
    "Jest",
    "CICD"
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <RevealonScroll>
<div className="max-w-6xl mx-auto w-full">
  {/* Heading */}
  <div className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">
      About Me
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
      Software Engineer focused on building scalable, responsive, and
      interactive web applications.
    </p>
  </div>

  {/* About Card */}
  <div className="rounded-2xl p-8 md:p-10 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300">
    <div className="space-y-5">
      <p className="text-gray-300 text-base md:text-lg leading-8">
        I&apos;m a Software Engineer with a strong foundation in Computer
        Science and professional experience in frontend development. I
        specialize in building modern web applications using React,
        JavaScript, and a range of frontend technologies.
      </p>

      <p className="text-gray-300 text-base md:text-lg leading-8">
        My experience includes developing responsive user interfaces,
        reusable components, state management, API integration, and
        real-time communication. 
        {/* I&apos;ve also worked with technologies such
        as PixiJS and GSAP to create interactive and engaging web
        experiences. */}
      </p>

      <p className="text-gray-300 text-base md:text-lg leading-8">
        I enjoy solving frontend challenges, improving application
        performance, and writing maintainable code that can scale with
        product requirements. I also value collaboration, clean architecture,
        and delivering reliable solutions that provide a great user
        experience.
      </p>
    </div>

    {/* Skills Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
      {/* Core Skills */}
      <div className="rounded-2xl p-6 border border-white/10 bg-black/20 hover:-translate-y-1 hover:border-blue-500/20 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-5 text-white">
          Core Skills
        </h3>

        <div className="flex flex-wrap gap-3">
          {frontendSkills.map((tech) => (
            <span
              key={tech}
              className="bg-blue-500/10 text-blue-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:shadow-[0_2px_10px_rgba(59,130,246,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Additional Skills */}
      <div className="rounded-2xl p-6 border border-white/10 bg-black/20 hover:-translate-y-1 hover:border-cyan-500/20 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-5 text-white">
          Additional Skills
        </h3>

        <div className="flex flex-wrap gap-3">
          {moreSkills.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/10 text-cyan-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-cyan-500/20 hover:shadow-[0_2px_10px_rgba(34,211,238,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>

  {/* Education + Experience */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
    {/* Education */}
    <div className="rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300">
      <h3 className="text-2xl font-semibold mb-6 text-white">
        🎓 Education
      </h3>

      <ul className="space-y-6 text-gray-300">
        <li className="border-l-2 border-blue-500 pl-4">
          <h4 className="font-semibold text-white">
            B.Tech in Computer Science
          </h4>

          <p className="text-sm text-gray-400 mt-1">
            Veer Madho Singh Bhandari Uttarakhand Technical University
          </p>

          <p className="text-sm text-gray-500 mt-1">
            2020 – 2023
          </p>
        </li>

        <li className="border-l-2 border-cyan-500 pl-4">
          <h4 className="font-semibold text-white">
            Diploma in Computer Science
          </h4>

          <p className="text-sm text-gray-400 mt-1">
            Uttarakhand Board of Technical Education
          </p>

          <p className="text-sm text-gray-500 mt-1">
            2017 – 2020
          </p>
        </li>
      </ul>
    </div>

    {/* Work Experience */}
    <div className="rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(34,211,238,0.12)] transition-all duration-300">
      <h3 className="text-2xl font-semibold mb-6 text-white">
        💼 Work Experience
      </h3>

      <div className="border-l-2 border-cyan-500 pl-4 text-gray-300">
        <h4 className="font-semibold text-white text-lg">
          Software Engineer — Chetu, Inc.
        </h4>

        <p className="text-sm text-gray-500 mb-3 mt-1">
          2023 – Present
        </p>

        <p className="leading-7 text-gray-400">
          Working on modern web applications using React, JavaScript, and
          related frontend technologies. Experienced in developing responsive
          interfaces, reusable components, API integrations, real-time
          functionality, and interactive user experiences.
        </p>

        <p className="leading-7 text-gray-400 mt-3">
          Contributing to application development and maintenance with a
          focus on clean code, performance, scalability, and delivering
          reliable solutions in a collaborative development environment.
        </p>
      </div>
    </div>
  </div>
</div>

      </RevealonScroll>
    </section>
  );
};