import { useState } from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiFastapi,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiPostman,
  SiSupabase,
  SiVite,
  SiDocker,
  SiRedux,
} from "react-icons/si";

const skills = [
  // Languages
  { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400", category: "Languages" },
  { name: "Python", icon: <FaPython />, color: "text-blue-400", category: "Languages" },
  { name: "Java", icon: <FaJava />, color: "text-orange-500", category: "Languages" },

  // Frontend
  { name: "React.js", icon: <FaReact />, color: "text-cyan-400", category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-300", category: "Frontend" },
  { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-600", category: "Frontend" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-600", category: "Frontend" },

  // Backend
  { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500", category: "Backend" },
  { name: "Express.js", icon: <SiExpress />, color: "text-gray-200", category: "Backend" },
  { name: "FastAPI", icon: <SiFastapi />, color: "text-teal-400", category: "Backend" },

  // Database
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-sky-500", category: "Database" },
  { name: "MongoDB", icon: <SiMongodb />, color: "text-green-400", category: "Database" },
  { name: "Supabase", icon: <SiSupabase />, color: "text-emerald-400", category: "Database" },
  { name: "SQL", icon: <FaDatabase />, color: "text-indigo-400", category: "Database" },

  // Tools & DevOps
  { name: "Git", icon: <FaGitAlt />, color: "text-orange-600", category: "Tools" },
  { name: "GitHub", icon: <FaGithub />, color: "text-white", category: "Tools" },
  { name: "Postman", icon: <SiPostman />, color: "text-orange-500", category: "Tools" },
  { name: "Docker", icon: <SiDocker />, color: "text-blue-400", category: "Tools" },
];

const categories = ["All", "Languages", "Frontend", "Backend", "Database", "Tools"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = activeCategory === "All"
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="h-1 w-12 bg-cyan-500 rounded-full mx-auto mb-3" />
          <p className="text-slate-400 max-w-md mx-auto text-xs sm:text-sm leading-relaxed">
            Technologies, frameworks, and tools I use to build scalable web applications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:text-white hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center justify-center cursor-default hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-200 group"
            >
              <div className={`text-3xl sm:text-4xl ${skill.color} group-hover:scale-110 transition-transform duration-200`}>
                {skill.icon}
              </div>

              <h3 className="mt-3 text-xs sm:text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </h3>

              <span className="mt-1 text-[10px] text-slate-500 font-medium">
                {skill.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}