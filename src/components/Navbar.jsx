function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-xl font-bold tracking-wider">
            RP
          </h1>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm">

            <a href="#about" className="hover:text-violet-400 transition">
              About
            </a>

            <a href="#projects" className="hover:text-violet-400 transition">
              Projects
            </a>

            <a href="#skills" className="hover:text-violet-400 transition">
              Skills
            </a>

            <a href="#contact" className="hover:text-violet-400 transition">
              Contact
            </a>

          </div>

          {/* Button */}
          <a
            href="#contact"
            className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 transition"
          >
            Hire Me
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;