import { motion } from "framer-motion";
import { FaBuilding, FaCheckCircle } from "react-icons/fa";

const experiences = [
  {
    year: "Dec 2026 - Present",
    title: "Full Stack Developer Intern",
    company: "Amplemind Technology Pvt. Ltd.",
    location: "Nagpur (On-Site)",
    isCurrent: true,
    points: [
      "Working on-site as a Full Stack Developer Intern building and maintaining web applications.",
      "Developing responsive frontend interfaces, backend APIs, and database integrations."
    ],
    skills: ["React.js", "Node.js", "Express.js", "PostgreSQL", "REST APIs"]
  },
  {
    year: "Jan 2026 - Nov 2026",
    title: "Software Development Intern",
    company: "IT-NetworkZ Infosystems Pvt. Ltd.",
    location: "Nagpur (On-Site)",
    isCurrent: false,
    points: [
      "Worked on-site on backend logic, script automation & REST APIs.",
      "Handled database structures, SQL execution, and system workflows."
    ],
    skills: ["Python", "Backend Logic", "SQL", "REST APIs"]
  },
  {
    year: "May 2025 - Jun 2025",
    title: "Python Developer Intern",
    company: "Industrial Internship",
    location: "1 Month",
    isCurrent: false,
    points: [
      "Worked on Python fundamentals, script automation, and logic development.",
      "Built backend data scripts and optimized algorithm efficiency."
    ],
    skills: ["Python", "Data Structures", "Scripting", "OOPs"]
  },
  {
    year: "Sep 2024 - Feb 2025",
    title: "Web Development Intern",
    company: "Labmentix Pvt. Ltd.",
    location: "6 Months Internship",
    isCurrent: false,
    points: [
      "Engineered full-stack apps using React.js, Node.js, Express & PostgreSQL.",
      "Designed RESTful APIs, handled Supabase integration, and tested endpoints."
    ],
    skills: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Supabase"]
  },
  {
    year: "2024",
    title: "Java Developer Intern",
    company: "Sumago Infotech",
    location: "Nashik (45 Days On-Site)",
    isCurrent: false,
    points: [
      "Completed 45 days on-site training on Core Java & Object-Oriented Programming.",
      "Worked on practical backend logic building and relational database design."
    ],
    skills: ["Core Java", "OOPs", "Logic Building", "SQL"]
  },
  {
    year: "2025 - 2026",
    title: "Website Head & Technical Head",
    company: "Pixel Committee & SAC",
    location: "KDKCE Nagpur",
    isCurrent: false,
    points: [
      "Serving as Website Head for Pixel Committee & Tech Head for Student Activity Center (SAC).",
      "Leading technical teams, managing event web platforms, and handling digital operations."
    ],
    skills: ["Leadership", "Web Dev", "Team Coordination", "Event Tech"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="w-full py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto w-full">

        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2">
            Work Experience & <span className="text-cyan-400">Leadership</span>
          </h2>
          <div className="h-1 w-12 bg-cyan-500 rounded-full mx-auto mb-3" />
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
            Practical industry exposure, internships, and technical responsibilities.
          </p>
        </div>

        {/* 2-Column Responsive Grid Row Layout */}
        <div className="grid md:grid-cols-2 gap-5">
          {experiences.map((item, index) => {
            const isLastOdd = index === experiences.length - 1 && experiences.length % 2 !== 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.2, delay: index * 0.1 }}
                className={`relative bg-slate-900/90 border ${
                  item.isCurrent ? "border-cyan-500/50 shadow-cyan-500/10 shadow-lg" : "border-slate-800"
                } p-5 rounded-2xl flex flex-col justify-between hover:border-cyan-400/60 transition-all group ${
                  isLastOdd ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Header Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        item.isCurrent
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse"
                          : "bg-slate-950 text-cyan-400 border-slate-800"
                      }`}
                    >
                      {item.isCurrent ? "Active Role" : item.year}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium bg-slate-950 px-2 py-0.5 rounded border border-slate-800/80">
                      {item.location}
                    </span>
                  </div>

                  {/* Role Title & Company */}
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400/90 mt-1 flex items-center gap-1.5">
                    <FaBuilding className="text-slate-500 text-[10px]" />
                    <span>{item.company}</span>
                  </p>

                  {/* Bullet Points */}
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <FaCheckCircle className="text-cyan-400 text-[10px] shrink-0 mt-1" />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-800/80">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}