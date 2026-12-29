
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaBuilding } from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      role: "Software Engineer",
      year: "July 2026 - Present",
      company: "Futures First",
      description: [
        "Developed and enhanced PRO, a central trading platform, with a focus on real-time price pipelines, trading modules and portfolio management features.",
        "Worked on backend services, Kafka-based data pipelines, trade journal analytics and internal trading tools to improve system reliability and usability.",
        "Contributed to branch-level dashboards and investigating data and performance issues across trading applications."
      ],
      technologies: ["JavaScript", "Node.js", "Kafka", "MongoDB", "REST APIs", "Trading Systems"]
    },
    {
      role: "Quant & Algo Developer Intern",
      year: "September 2025 - June 2026",
      company: "Futures First",
      description: [
        "Developed real-time pricing systems and trading modules supporting multiple products, strategies, contracts and user-defined instruments.",
        "Worked on portfolio management features, internal dashboards and data visualisation tools to improve trading workflows.",
        "Built interactive applications using React and Redux, integrating live market data through Lightstreamer and backend services."
      ],
      technologies: ["React.js", "Redux", "JavaScript", "Lightstreamer", "Node.js", "MongoDB"]
    },
    {
      role: "Project Intern",
      year: "December 2024 - February 2025",
      company: "Indian Institute of Technology, Kharagpur",
      description: [
        "Investigated shift bribery in social networks, studying how strategic manipulation can influence voting outcomes.",
        "Explored the computational complexity of the problem, establishing NP-completeness for certain cases and identifying polynomial-time solutions for specific scenarios."
      ],
      technologies: ["Complexity Theory", "Graph Theory", "Social Networks"]
    },
    {
      role: "Research Intern",
      year: "May 2024 - October 2024",
      company: "Cellular Automata India",
      description: [
        "Designed a 5-neighborhood Cellular Automata-based pattern classifier, achieving 20–30% higher efficiency than conventional classifiers across 7 benchmark datasets.",
        "Analysed over 1 lakh binary CA rules and shortlisted 150 promising rules for the classification model.",
        "Research selected for the 4th Asian Symposium on Cellular Automata Technology and published in Springer Nature."
      ],
      technologies: ["Cellular Automata", "Python", "Data Analysis", "Machine Learning"]
    },
    {
      role: "Positions of Responsibility",
      year: "2024 - 2026",
      company: "Various Clubs & Tech Communities",
      description: [
        "Management Lead, Google Developer Groups IEM — coordinated a student community of over 1,200 members.",
        "Co-Lead, AlgoZenith IEM — mentored students and organised technical sessions and hands-on activities.",
        "Member, Women in Technology — contributed to community initiatives promoting diversity in tech.",
        "Reception Chair, SAE IEM Collegiate Club — coordinated event operations and delegate management."
      ],
      technologies: ["Leadership", "Mentoring", "Team Management", "Community Building"]
    }
  ];

  return (
    <section id="experience" className="py-8">
      <div className="border-b border-neutral-800/40 pb-12 px-6 py-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-sm font-medium text-indigo-400 mb-3 uppercase tracking-wider">
            My Journey
            <motion.div
              className="absolute w-32 h-1 bg-gradient-to-r from-indigo-500 to-purple-400
                         left-1/2 transform -translate-x-1/2 rounded-full mt-2"
              initial={{ width: 0 }}
              whileInView={{ width: "8rem" }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ amount: 0.5 }}
            ></motion.div>
          </h1>

          <h2 className="text-3xl p-4 md:text-4xl font-bold text-white mb-2">
            Experience & Leadership
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className={`mb-8 relative ${
                index === experiences.length - 1 ? "" : "pb-8"
              }`}
            >
              {/* Timeline Connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 to-transparent"></div>
              )}

              <div className="flex flex-col md:flex-row gap-6">

                {/* Timeline Dot */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-teal-500/20 border border-teal-500/50 flex items-center justify-center text-teal-400">
                    <FaBriefcase size={18} />
                  </div>
                </div>

                {/* Experience Details */}
                <div className="flex-grow bg-neutral-800/30 backdrop-blur-sm rounded-xl border border-neutral-700/30 p-4 md:p-6">

                  {/* Role & Year */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-0">
                      {experience.role}
                    </h3>

                    <div className="flex items-center text-xs text-teal-300 font-medium">
                      <FaCalendarAlt className="mr-1" />
                      <span>{experience.year}</span>
                    </div>
                  </div>

                  {/* Company */}
                  <div className="flex items-center mb-3 text-neutral-300 text-sm">
                    <FaBuilding className="mr-2" />
                    <span className="font-medium">{experience.company}</span>
                  </div>

                  {/* Description */}
                  <ul className="space-y-2 mb-4">
                    {experience.description.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-neutral-300 text-sm flex items-start"
                      >
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 mr-2 flex-shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2 py-1 text-xs font-medium bg-teal-500/10 text-teal-300 rounded-full border border-teal-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
