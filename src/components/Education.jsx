function Education() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32">
      <div className="text-center mb-16">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Education
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Academic Foundation
        </h2>
      </div>

      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8">
        <h3 className="text-2xl font-semibold mb-3">
          Diploma in Artificial Intelligence & Machine Learning
        </h3>

        <p className="text-gray-400 mb-4">
          Currently pursuing a Diploma in Artificial Intelligence and
          Machine Learning while building practical skills in AI,
          web development, and emerging technologies.
        </p>

        <span className="inline-block px-4 py-2 rounded-lg bg-violet-500/20 text-violet-300">
          3rd Year
        </span>
      </div>
    </section>
  );
}

export default Education;