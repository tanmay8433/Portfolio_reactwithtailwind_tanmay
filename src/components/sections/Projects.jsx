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

  const projectTech1 = [
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript",
    "PixiJS",
    "GSAP",
    "Git",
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
              A selection of projects that showcase my frontend development
              skills, UI work, and interactive application experience.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">
                  Fantasy Sports Application
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  Built an interactive fantasy-style movie platform where users
                  can engage in a unique blend of entertainment and competition.
                  Focused on responsive UI, reusable components, and smooth user
                  interactions.
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {projectTech.map((tech, key) => (
                    <span
                      key={key}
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

            {/* Project 2 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-8 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(34,211,238,0.12)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">
                  Slot Games
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  Developed 10+ casino-style slot games featuring free spins,
                  wheel bonuses, jackpot systems, wild mechanics, and engaging
                  gameplay animations using modern frontend game libraries.
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {projectTech1.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-cyan-500/10 text-cyan-400 py-2 px-4 rounded-full text-sm font-medium hover:bg-cyan-500/20 hover:shadow-[0_2px_10px_rgba(34,211,238,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <a
                  href="https://portfolio-03f373.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-cyan-400 hover:text-cyan-200 font-medium transition-colors"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealonScroll>
    </section>
  );
};