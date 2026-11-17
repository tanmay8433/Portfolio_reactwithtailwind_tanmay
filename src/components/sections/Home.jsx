import { RevealonScroll } from "../RevealonScroll";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-4"
    >
      <RevealonScroll>
       
<div className="text-center z-10 max-w-5xl mx-auto">
  {/* Greeting */}
  <p className="text-blue-400 text-sm sm:text-base font-medium mb-4 tracking-widest uppercase">
    Software Engineer • Frontend Developer
  </p>

  {/* Heading */}
  <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
    Hi, I&apos;m{" "}
    <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
      Tanmay Agarwal
    </span>
  </h1>

  {/* Subheading */}
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6">
    I build modern, scalable & interactive web experiences.
  </h2>

  {/* Description */}
  <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-8">
    Software Engineer with professional experience in frontend development,
    specializing in React, JavaScript, API integration, real-time
    applications.
    {/* , and interactive experiences with technologies like */}
    {/* PixiJS and GSAP. */}
  </p>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
    <a
      href="#projects"
      className="bg-blue-500 text-white py-3 px-8 rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(59,130,246,0.45)]"
    >
      View Projects
    </a>

    <a
      href="#contact"
      className="border border-blue-500/50 text-blue-400 py-3 px-8 rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
    >
      Let&apos;s Connect
    </a>
  </div>
</div>
      </RevealonScroll>
    </section>
  );
};