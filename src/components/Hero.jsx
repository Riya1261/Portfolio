function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="max-w-7xl mx-auto text-center">

        <p className="text-violet-400 uppercase tracking-[5px] mb-4">
          Welcome To My Portfolio
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Riya Patil
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
          AI/ML Student • Creative Developer • Tech Enthusiast
        </h2>

        <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
          Passionate about Artificial Intelligence, Machine Learning,
          and modern web development. I enjoy building innovative,
          user-focused digital experiences.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="px-6 py-3 bg-violet-600 rounded-xl hover:bg-violet-500 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition"
          >
            Contact Me
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;