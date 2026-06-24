function BeyondCode() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">

      <div className="text-center mb-16">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Beyond Code
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Interests & Creativity
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Web Development */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 transition">

          <div className="text-5xl mb-6">💻</div>

          <h3 className="text-2xl font-semibold mb-4">
            Web Development
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Passionate about crafting modern, responsive,
            and user-centric websites that combine functionality,
            creativity, and seamless user experiences.
          </p>

        </div>

        {/* Content Editing */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 transition">

          <div className="text-5xl mb-6">✍️</div>

          <h3 className="text-2xl font-semibold mb-4">
            Content Editing
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Focused on refining digital content for clarity,
            engagement, structure, and impact while improving
            communication and storytelling.
          </p>

        </div>

      </div>

    </section>
  );
}

export default BeyondCode;