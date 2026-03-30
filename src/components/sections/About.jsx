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
    "PixiJS",
    "GSAP",
    "Git",
  ];

  const moreSkills = [
    "Tailwind CSS",
    "TypeScript",
    "Vue.js",
    "Next.js",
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
              A frontend developer focused on building modern, scalable, and
              engaging web experiences.
            </p>
          </div>

          {/* About Card */}
          <div className="rounded-2xl p-8 md:p-10 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300">
            <p className="text-gray-300 text-base md:text-lg leading-8 mb-8">
              Passionate developer with a strong background in computer science
              and a deep understanding of modern web technologies. Skilled in
              building responsive and scalable web applications using React,
              JavaScript, and tools like PixiJS and GSAP. Experienced in
              creating user-friendly interfaces, integrating APIs, and
              collaborating with teams to deliver high-quality products on time.
            </p>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Core Skills */}
              <div className="rounded-2xl p-6 border border-white/10 bg-black/20 hover:-translate-y-1 hover:border-blue-500/20 transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 text-white">
                  Core Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-blue-500/20 hover:shadow-[0_2px_10px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* More Skills */}
              <div className="rounded-2xl p-6 border border-white/10 bg-black/20 hover:-translate-y-1 hover:border-cyan-500/20 transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 text-white">
                  More Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {moreSkills.map((tech, key) => (
                    <span
                      key={key}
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
              <h3 className="text-2xl font-semibold mb-5 text-white">
                🎓 Education
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li className="border-l-2 border-blue-500 pl-4">
                  <h4 className="font-semibold text-white">
                    B.Tech in Computer Science
                  </h4>
                  <p className="text-sm text-gray-400">
                    Veer Madho Singh Bhandari Uttarakhand Technical University
                  </p>
                  <p className="text-sm text-gray-500">2020 – 2023</p>
                </li>

                <li className="border-l-2 border-cyan-500 pl-4">
                  <h4 className="font-semibold text-white">
                    Diploma in Computer Science
                  </h4>
                  <p className="text-sm text-gray-400">
                    Uttarakhand Board of Technical Education
                  </p>
                  <p className="text-sm text-gray-500">2017 – 2020</p>
                </li>
              </ul>
            </div>

            {/* Work Experience */}
            <div className="rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(34,211,238,0.12)] transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-5 text-white">
                💼 Work Experience
              </h3>

              <div className="border-l-2 border-blue-500 pl-4 text-gray-300">
                <h4 className="font-semibold text-white text-lg">
                  Software Engineer at Chetu, Inc.
                </h4>
                <p className="text-sm text-gray-500 mb-2">2023 – Present</p>
                <p className="leading-7 text-gray-400">
                  Developed and maintained modern web applications using React,
                  JavaScript, and related frontend technologies. Worked on
                  responsive UI development, reusable components, API
                  integration, and performance optimization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealonScroll>
    </section>
  );
};