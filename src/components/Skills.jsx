function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      skills: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "REST APIs", "Supabase"],
    },
    {
      title: "Artificial Intelligence",
      skills: ["AI Tools", "Machine Learning", "LLMs", "Automation"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Figma"],
    },
  ];

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-32"
    >
      <div className="text-center mb-16">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Tech Arsenal
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Skills & Technologies
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {skillGroups.map((group, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-violet-400 transition"
          >
            <h3 className="text-2xl font-semibold mb-6 text-violet-400">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 hover:bg-violet-500/20 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;