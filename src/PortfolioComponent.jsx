import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaCode,
  FaDownload,
} from "react-icons/fa";

const Portfolio = () => {
  const skills = [
    "C++",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
    "DSA",
    "Postman",
    "REST API",
    "Full Stack Development",
  ];

  const projects = [
    {
      title: "Video Streaming Platform",
      description:
        "Adaptive bitrate streaming using HLS with secure uploads and Cloudinary integration.",
      tech: "React • Node • MongoDB • HLS • Cloudinary",
      github: "https://github.com/Devanshchabba/Video-Hub-Project-Full-Stack",
      live: "https://video-hub-project-full-stack.vercel.app/",
    },
    {
      title: "Blog Application",
      description:
        "Authentication, CRUD operations, responsive UI and REST API integration.",
      tech: "React • Express • MongoDB",
      github: "https://github.com/Devanshchabba/BlogApp",
    //   live: "https://blog-application.vercel.app/",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio showcasing projects, skills and coding profiles.",
      tech: "React • Tailwind",
      github: "https://github.com/Devanshchabba/Portfolio",
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-400 font-medium">
              Full Stack Developer
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-4">
              Devansh
              <span className="text-blue-500"> Chabba</span>
            </h1>

            <p className="text-slate-400 mt-6 text-lg leading-relaxed">
              B.Tech student passionate about Full Stack Development,
              Data Structures & Algorithms, and building scalable web
              applications using modern technologies.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#projects"
                className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
              >
                View Projects
              </a>

              <a
                href="https://drive.google.com/file/d/1RH583jOdmvbN0PphpLmmqgh5CAAjd9bf/view?usp=sharing"
                className="px-6 py-3 border border-slate-700 rounded-lg hover:border-blue-500 flex items-center gap-2"
              >
                <FaDownload />
                Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="h-72 w-72 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 p-1">
              <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center">
                <FaCode size={100} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-4">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=chabbadevansh@gmail.com"
            className="bg-slate-900 p-4 rounded-xl flex items-center gap-3"
          >
            <FaEnvelope />
            Email
          </a>

          <a
            href="https://github.com/Devanshchabba"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-900 p-4 rounded-xl flex items-center gap-3"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/devansh-chabba-3726421b9/"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-900 p-4 rounded-xl flex items-center gap-3"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://leetcode.com/u/Devansh_chabba/"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-900 p-4 rounded-xl flex items-center gap-3"
          >
            <FaCode />
            LeetCode
          </a>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8">About Me</h2>

        <div className="bg-slate-900 rounded-2xl p-8">
          <p className="text-slate-400 leading-relaxed">
            I am a passionate software developer currently pursuing B.Tech.
            I enjoy solving coding problems, building full-stack applications,
            and learning new technologies. My interests include Web
            Development, Backend Engineering, Cloud Computing, and DevOps.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-5 py-2 bg-blue-600/10 border border-blue-500/30 text-blue-400 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">Education</h2>

        <div className="bg-slate-900 rounded-2xl p-8">
          <h3 className="text-xl font-semibold">
            Bachelor of Technology (B.Tech)
          </h3>

          <p className="text-slate-400 mt-2">
            University Institute of Technology
          </p>

          <p className="text-slate-500 mt-1">
             Graduation Batch : 2022-2026
          </p>
          <p className="text-slate-500 mt-1">
            CGPA: 8.10/10
          </p>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 pb-20"
      >
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 rounded-2xl p-6 border border-slate-800"
            >
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="text-slate-400 mt-4">
                {project.description}
              </p>

              <p className="text-blue-400 text-sm mt-4">
                {project.tech}
              </p>

              <div className="flex gap-6 mt-6">
                <a
                  href={project.github}
                  className="flex items-center gap-2 hover:text-blue-400"
                >
                  <FaGithub />
                  Code
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    className="flex items-center gap-2 hover:text-blue-400"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coding Profiles */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">
          Coding Profiles
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold">
              LeetCode
            </h3>
            <p className="text-slate-400 mt-2">
              250+ Problems Solved
            </p>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold">
              GitHub
            </h3>
            <p className="text-slate-400 mt-2">
              Open Source & Personal Projects
            </p>
          </div>

          <div className="bg-slate-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold">
              DSA
            </h3>
            <p className="text-slate-400 mt-2">
              Strong Problem Solving
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500">
            © 2026 Devansh Chabba
          </p>

          <div className="flex gap-5 mt-4 md:mt-0 text-xl">
            <FaGithub />
            <FaLinkedin />
            <FaEnvelope />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;