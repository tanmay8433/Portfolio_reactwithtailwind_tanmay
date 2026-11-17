import { RevealonScroll } from "../RevealonScroll";

export const Projects = () => {
  const projectTech = [
    "HTML",
    "CSS",
    "Bootstrap",
    "MUI",
    "JavaScript",
    "React",
    "Axios",
    "SignalR",
    "Redux Toolkit",
  ];

  // const projectTech1 = [
  //   "HTML",
  //   "CSS",
  //   "Bootstrap",
  //   "JavaScript",
  //   // "PixiJS",
  //   // "GSAP",
  //   "Git",
  // ];
  const webProjectTech = [
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "REST API",
  "Responsive UI",
];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <RevealonScroll>
  
<div className="max-w-6xl mx-auto w-full">
  {/* Heading */}
  <div className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">
      Featured Projects
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
      A selection of web development and interactive projects showcasing my
      experience with React, JavaScript, modern UI development, and HTML5.
    </p>
  </div>

  {/* Projects Grid */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {/* Project 1 - Gaffer */}
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-semibold text-white">
            Gaffer
          </h3>

          <span className="shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Web Development
          </span>
        </div>

        <p className="text-gray-400 leading-7 mb-6">
          A modern web application developed with a focus on responsive UI,
          reusable React components, API integration, and smooth user
          interactions. Worked on frontend development to create a scalable
          and user-friendly web experience.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {projectTech.map((tech) => (
            <span
              key={tech}
              className="bg-blue-500/10 text-blue-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:shadow-[0_2px_10px_rgba(59,130,246,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <a
          href="https://gafferapp.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-400 hover:text-blue-200 font-medium transition-colors"
        >
          View Project →
        </a>
      </div>
    </div>

    {/* Project 2 - HTML5 Games */}
    {/* <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(34,211,238,0.12)] transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-semibold text-white">
            HTML5 Interactive Games
          </h3>

          <span className="shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            Game Development
          </span>
        </div>

        <p className="text-gray-400 leading-7 mb-6">
          Developed interactive HTML5 games with responsive interfaces,
          animations, interactive gameplay elements, and smooth user
          experiences. Focused on frontend implementation, performance, and
          engaging visual interactions.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {projectTech1.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/10 text-cyan-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-cyan-500/20 hover:shadow-[0_2px_10px_rgba(34,211,238,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <a
          href="https://portfolio-tanmay8433.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-cyan-400 hover:text-cyan-200 font-medium transition-colors"
        >
          View Project →
        </a>
      </div>
    </div> */}

    {/* Project 3 - Perys Bingo */}
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-semibold text-white">
            Perys Bingo
          </h3>

          <span className="shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            React Development
          </span>
        </div>

        <p className="text-gray-400 leading-7 mb-6">
          Web application development focused on building responsive
          interfaces, reusable frontend components, and a smooth user
          experience across different screen sizes.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {webProjectTech.map((tech) => (
            <span
              key={tech}
              className="bg-blue-500/10 text-blue-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:shadow-[0_2px_10px_rgba(59,130,246,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <a
        href="https://perysbingo.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-blue-400 hover:text-blue-200 font-medium transition-colors"
      >
        View Project →
      </a>
    </div>

    {/* Project 4 - Norvexa */}
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(34,211,238,0.12)] transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-semibold text-white">
            Norvexa
          </h3>

          <span className="shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            Web Development
          </span>
        </div>

        <p className="text-gray-400 leading-7 mb-6">
          Modern web application focused on responsive frontend development,
          user interface implementation, and creating a smooth and
          accessible user experience.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {webProjectTech.map((tech) => (
            <span
              key={tech}
              className="bg-cyan-500/10 text-cyan-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-cyan-500/20 hover:shadow-[0_2px_10px_rgba(34,211,238,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <a
        href="https://norvexa.com/login"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-cyan-400 hover:text-cyan-200 font-medium transition-colors"
      >
        View Project →
      </a>
    </div>

    {/* Project 5 - Resident Rev */}
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300 flex flex-col justify-between ">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-semibold text-white">
            Resident Rev
          </h3>

          <span className="shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Web Application
          </span>
        </div>

        <p className="text-gray-400 leading-7 mb-6 max-w-4xl">
          A modern web application focused on delivering a responsive and
          user-friendly experience. Worked with modern frontend development
          practices to build clean interfaces and reusable components.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {webProjectTech.map((tech) => (
            <span
              key={tech}
              className="bg-blue-500/10 text-blue-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:shadow-[0_2px_10px_rgba(59,130,246,0.2)] transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <a
        href="https://www.resident-rev.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-blue-400 hover:text-blue-200 font-medium transition-colors"
      >
        View Project →
      </a>
    </div>
  </div>
</div>


      </RevealonScroll>
    </section>
  );
};