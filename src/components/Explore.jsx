const topics = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Web Development",
  "Creative Coding",
  "AI Applications",
];

export default function Explore() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <div className="text-center mb-16">

        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Currently Exploring
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Building The Future
        </h2>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {topics.map((topic, index) => (
          <div
            key={index}
            className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 hover:-translate-y-2 transition duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-6">
              ✦
            </div>

            <h3 className="text-xl font-semibold mb-3">
              {topic}
            </h3>

            <p className="text-gray-400">
              Continuously learning and experimenting with modern technologies
              to create innovative digital experiences.
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}