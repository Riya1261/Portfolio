function Contact() {
  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-32"
    >
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 text-center">

        <p className="text-violet-400 uppercase tracking-[4px] mb-3">
          Contact
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Build Something Amazing Together
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Open to collaboration, internships, projects,
          and opportunities in AI, Machine Learning,
          and Web Development.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <a
            href="mailto:riyapatil1261@gmail.com"
            className="px-6 py-3 bg-violet-600 rounded-xl hover:bg-violet-500 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/Riya1261"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition"
          >
            GitHub Profile
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;