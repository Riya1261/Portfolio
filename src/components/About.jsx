import FadeIn from "./FadeIn";

function About() {
  return (
    <FadeIn>
     <section id="about"
        id="about"
        className="max-w-7xl mx-auto px-6 py-32"
      >
        <div className="text-center mb-16">
          <p className="text-violet-400 uppercase tracking-[4px] mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            From Curiosity to Creation
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed">
            I'm Riya Patil, an AI/ML student and aspiring developer passionate
            about creating intelligent digital experiences. I enjoy exploring
            artificial intelligence, web technologies, and innovative solutions
            that combine creativity with functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4">
              Learning Mindset
            </h3>

            <p className="text-gray-400">
              Constantly exploring new technologies, frameworks,
              and tools to improve my skills and stay future-ready.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4">
              AI & Innovation
            </h3>

            <p className="text-gray-400">
              Passionate about Artificial Intelligence,
              Machine Learning, and building solutions
              that solve real-world problems.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4">
              Creative Development
            </h3>

            <p className="text-gray-400">
              Combining design, technology, and creativity
              to build engaging and user-focused digital experiences.
            </p>
          </div>

        </div>
      </section>
    </FadeIn>
  );
}

export default About;