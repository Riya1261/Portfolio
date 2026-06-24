export default function Experience() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32">

      <div className="text-center mb-20">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Experience
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Real World Learning
        </h2>
      </div>

      <div className="relative">

        {/* Timeline Line */}
        <div className="absolute left-5 top-0 h-full w-[2px] bg-violet-500"></div>

        {/* Timeline Item */}
        <div className="relative pl-16">

          <div className="absolute left-0 top-2 w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center">
            🚀
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-semibold mb-2">
              Intern
            </h3>

            <p className="text-violet-400 mb-4">
              Elite Forums
            </p>

            <p className="text-gray-400 leading-relaxed">
              Working on technology-based projects while learning
              real-world development practices, collaboration,
              project workflows, and problem-solving approaches.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}