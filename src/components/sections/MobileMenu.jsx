export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.95)] backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out md:hidden ${
        menuOpen
          ? "h-screen opacity-100 pointer-events-auto"
          : "h-0 opacity-0 pointer-events-none"
      }`}
    >
      {/* Close Button */}
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-5 right-6 text-white text-4xl focus:outline-none cursor-pointer hover:text-blue-400 transition-colors"
        aria-label="Close Menu"
      >
        &times;
      </button>

      {/* Nav Links */}
      <div className="flex flex-col items-center space-y-6">
        {navLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={`text-2xl font-semibold text-white transform transition-all duration-300 hover:text-blue-400 ${
              menuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-5"
            }`}
            style={{
              transitionDelay: menuOpen ? `${index * 100}ms` : "0ms",
            }}
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};