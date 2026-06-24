function Projects() {
  const projects = [
    {
      title: "StockMaster",
      description:
        "A modular inventory management system designed to streamline stock tracking and inventory operations.",
      tech: ["React", "JavaScript", "Tailwind CSS", "Supabase"],
      icon: "📦",
    },
    {
      title: "Creative Web Experience",
      description:
        "A modern responsive website focused on clean design, smooth user experience, and mobile-friendly layouts.",
      tech: ["React", "Vite", "Tailwind CSS"],
      icon: "🌐",
    },
  ];

  return (
    <section id="projects"
      id="projects"
      className="max-w-7xl mx-auto px-6 py-32"
    >
      <div className="text-center mb-16">
        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Selected Works
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Featured Projects
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8"
          >
            <div className="h-48 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 mb-6 flex items-center justify-center text-7xl">
              {project.icon}
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((item, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-white/10 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;