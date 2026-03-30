import { RevealonScroll } from "../RevealonScroll";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-4"
    >
      <RevealonScroll>
        <div className="text-center z-10 max-w-4xl mx-auto">
          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-tight">
            Hi, I&apos;m Tanmay Agarwal
          </h1>

          {/* Subtext */}
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-8">
            I&apos;m a Frontend Developer who loves crafting clean, scalable,
            and interactive web applications. My goal is to build digital
            experiences that combine exceptional performance with thoughtful
            design.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-8 rounded-xl font-medium transition-all duration-300 relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(59,130,246,0.45)]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-blue-500/50 text-blue-400 py-3 px-8 rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealonScroll>
    </section>
  );
};