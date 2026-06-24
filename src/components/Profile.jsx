import React from "react";

function Profile() {
  return (
    <section id="about" className="w-full py-20 px-6 text-center">

      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        About Me
      </h2>

      <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
        Hi 👋 I'm Riya. I am learning React and building my own portfolio website.
        I enjoy creating modern web apps and improving my frontend skills step by step.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">

        <span className="px-4 py-2 bg-violet-600/20 border border-violet-500 rounded-full">
          React
        </span>

        <span className="px-4 py-2 bg-violet-600/20 border border-violet-500 rounded-full">
          JavaScript
        </span>

        <span className="px-4 py-2 bg-violet-600/20 border border-violet-500 rounded-full">
          HTML
        </span>

        <span className="px-4 py-2 bg-violet-600/20 border border-violet-500 rounded-full">
          CSS
        </span>

      </div>

    </section>
  );
}

export default Profile;