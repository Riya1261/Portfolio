function Hackathon() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32">

      <div className="text-center mb-16">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Hackathon Experience
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Innovation Under Pressure
        </h2>
      </div>

      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400/50 transition">

        <div className="flex items-center gap-4 mb-6">
          <div className="text-4xl">🏆</div>

          <div>
            <h3 className="text-2xl font-semibold">
              Internal College Hackathon
            </h3>

            <p className="text-violet-400">
              Participant
            </p>
          </div>
        </div>

        <p className="text-gray-400 leading-relaxed">
          Participated in an internal college hackathon,
          strengthening skills in teamwork, idea validation,
          rapid prototyping, innovation, and problem-solving
          while developing solutions under time constraints.
        </p>

      </div>

    </section>
  );
}

export default Hackathon;