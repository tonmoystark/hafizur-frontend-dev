import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import pro1 from "../assets/pro1.webp";
import pro2 from "../assets/pro2.webp";
import pro3 from "../assets/pro3.webp";
import pro4 from "../assets/pro4.webp";
import pro5 from "../assets/pro5.webp";

interface ProjectContainerProps {
  image: string;
  title: string;
  description: string;
  stack: string[];
  liveLink: string;
  githubLink: string;
}

const ProjectData: ProjectContainerProps[] = [
  {
    image: pro1,
    title: "Task Flow Management App",
    description:
      "A task management system with role-based dashboards where admins assign tasks and employees track their task status using Context API and LocalStorage.",
    stack: ["React", "TailwindCSS", "Context API"],
    liveLink: "https://task-flow-employee-task-manager.vercel.app/",
    githubLink:
      "https://github.com/tonmoystark/task-flow-employee-task-manager",
  },
  {
    image: pro2,
    title: "Mood Tracking App",
    description:
      "A simple and calming interface that helps users log daily moods and sleep patterns, encouraging self-reflection.",
    stack: ["HTML", "TailwindCSS", "JavaScript"],
    liveLink: "https://mood-tracking-ui.vercel.app/",
    githubLink: "https://github.com/tonmoystark/mood-tracking-ui",
  },
  {
    image: pro3,
    title: "Bookmark Manager App",
    description:
      "An intuitive bookmark manager that allows users to organize, search, and categorize saved links.",
    stack: ["HTML", "TailwindCSS", "JavaScript"],
    liveLink: "https://bookmark-manager-weld.vercel.app/",
    githubLink: "https://github.com/tonmoystark/bookmark-manager",
  },
  {
    image: pro4,
    title: "Frontend Developer Portfolio",
    description:
      "A responsive personal portfolio website designed to showcase projects and experience.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://tonmoystark.github.io/FrontEnd-Developer-Tonmoy/",
    githubLink: "https://github.com/tonmoystark/FrontEnd-Developer-Tonmoy",
  },
  {
    image: pro5,
    title: "Quiz App",
    description:
      "An interactive quiz application with instant feedback and score display.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://tonmoystark.github.io/quiz-app/",
    githubLink: "https://github.com/tonmoystark/quiz-app",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Projects = () => {
  const [featured, ...others] = ProjectData;

  return (
    <section
      id="projects"
      className="py-24 bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="font-mono-meta text-xs text-[#8a847a]">
              <span className="text-[#e29443]">02</span> / Projects
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-[#efe9de]">
              Selected work
            </h2>
          </div>

          <span className="font-mono-meta text-xs text-[#8a847a]">
            {String(ProjectData.length).padStart(2, "0")} shipped apps
          </span>
        </motion.div>

        {/* Featured project (01) */}
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 p-2 grid lg:grid-cols-12 gap-2 transition-colors duration-150 hover:border-[#efe9de]/14"
        >
          <div className="lg:col-span-7 rounded-lg overflow-hidden bg-[#12110f] border border-[#efe9de]/6">
            <img
              src={featured.image}
              alt={featured.title}
              loading="lazy"
              className="w-full h-full aspect-[16/10] object-cover object-top block"
            />
          </div>

          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono-meta text-xs text-[#8a847a]">
                <span className="text-[#e29443]">01</span> / Featured
              </p>

              <h3 className="mt-3 font-heading text-2xl font-medium tracking-[-0.015em] text-[#efe9de]">
                {featured.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.65] text-[#aaa398]">
                {featured.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#262421] border border-[#efe9de]/8 font-mono-meta text-xs text-[#aaa398]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#efe9de]/8 flex flex-wrap items-center gap-3">
              <a
                href={featured.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#efe9de] text-[#161513] text-sm font-medium transition-[background-color,transform] duration-150 hover:bg-[#ffffff] active:scale-[0.98]"
              >
                <span>Live site</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>

              <a
                href={featured.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#262421] border border-[#efe9de]/10 text-sm text-[#aaa398] transition-[background-color,border-color,color] duration-150 hover:bg-[#2f2c28] hover:border-[#efe9de]/18 hover:text-[#efe9de]"
              >
                <Github className="w-4 h-4" strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </motion.article>

        {/* Balanced 2x2 grid (02 - 05) */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {others.map((project, index) => {
            const number = String(index + 2).padStart(2, "0");

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: (index % 2) * 0.06,
                  ease: EASE,
                }}
                className="flex flex-col rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 p-2 transition-colors duration-150 hover:border-[#efe9de]/14"
              >
                <div className="rounded-lg overflow-hidden bg-[#12110f] border border-[#efe9de]/6">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top block"
                  />
                </div>

                <div className="flex flex-col grow p-5">
                  <span className="font-mono-meta text-xs text-[#8a847a]">
                    {number}
                  </span>

                  <h3 className="mt-2 font-heading text-lg font-medium tracking-[-0.01em] text-[#efe9de]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.6] text-[#aaa398] grow">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#262421] border border-[#efe9de]/8 font-mono-meta text-xs text-[#aaa398]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#efe9de]/8 flex items-center justify-between gap-4">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#8a847a] transition-colors duration-150 hover:text-[#efe9de]"
                    >
                      <Github className="w-4 h-4" strokeWidth={1.5} />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#efe9de] transition-colors duration-150 hover:text-[#e29443]"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
