import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiGit,
} from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import picture from "/picture.png";

const skills = [
  { name: "React", icon: SiReact },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "REST API", icon: TbApi },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: FaGithub },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/8"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-12"
        >
          <p className="font-mono-meta text-xs text-[#8a847a]">
            <span className="text-[#e29443]">01</span> / About
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-[#efe9de]">
            About me
          </h2>
        </motion.div>

        {/* Editorial bio + portrait */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-7 space-y-5 text-[15px] sm:text-base leading-[1.7] text-[#aaa398] max-w-xl"
          >
            <p>
              I&apos;m a dedicated{" "}
              <span className="text-[#efe9de] font-medium">
                Frontend Developer
              </span>{" "}
              who builds clean, responsive, and performance-focused web
              applications with attention to detail and user experience.
            </p>

            <p>
              I work primarily with React and TypeScript, designing interfaces
              that combine technical precision with deliberate interactions and
              maintainable component systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="w-full max-w-[300px] rounded-2xl bg-[#1c1a18] border border-[#efe9de]/8 p-2">
              <div className="rounded-lg overflow-hidden bg-[#12110f]">
                <img
                  src={picture}
                  alt="Portrait of Hafizur Rahman at his studio desk"
                  width={600}
                  height={750}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              </div>
              <div className="px-2 pt-2.5 pb-1 flex items-center justify-between">
                <span className="text-xs font-medium text-[#efe9de]">
                  Hafizur Rahman
                </span>
                <span className="font-mono-meta text-xs text-[#8a847a]">
                  React · TypeScript
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech stack */}
        <div className="mt-20 pt-12 border-t border-[#efe9de]/8">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="font-heading text-lg font-medium text-[#efe9de]">
              Tech stack
            </h3>
            <span className="font-mono-meta text-xs text-[#8a847a]">
              08 technologies
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index, 5) * 0.04,
                    ease: EASE,
                  }}
                  className="group h-12 px-4 rounded-lg bg-[#1c1a18] border border-[#efe9de]/8 flex items-center gap-3 transition-[background-color,border-color] duration-150 hover:bg-[#262421] hover:border-[#efe9de]/14"
                >
                  <span className="w-5 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#8a847a] transition-colors duration-150 group-hover:text-[#e29443]" />
                  </span>
                  <span className="text-sm font-normal text-[#aaa398] transition-colors duration-150 group-hover:text-[#efe9de]">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
