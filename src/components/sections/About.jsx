import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-16 px-6 border-t border-slate-800/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Centered Heading */}
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="h-1 w-12 bg-cyan-500 rounded mt-2" />
        </div>

        {/* Content Section Below Heading */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-12 gap-8 items-center"
        >
          {/* Left Side - Honest Bio */}
          <div className="md:col-span-7 space-y-4">
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              I&apos;m <span className="text-white font-semibold">Pratik Zambare</span>,
              a final-year B.Tech Computer Science student at KDK College of Engineering, Nagpur,
              currently interning as a{" "}
              <span className="text-cyan-400 font-semibold">
                Full Stack Developer Intern at Amplemind Technology Pvt. Ltd., Nagpur
              </span>.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              With hands-on internship experience across MERN Stack, Python, FastAPI,
              C#/.NET, and PostgreSQL, I focus on building clean RESTful APIs,
              structured database schemas, and practical AI-assisted web applications.
              My goal is to contribute as a Backend or AI Engineer building reliable,
              scalable software products.
            </p>
          </div>

          {/* Right Side - Real Resume-Backed Stats */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800">
              <h3 className="text-cyan-400 text-3xl sm:text-4xl font-bold">25+</h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">REST APIs Built</p>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800">
              <h3 className="text-violet-400 text-3xl sm:text-4xl font-bold">4+</h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">Full-Stack Apps</p>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800">
              <h3 className="text-blue-400 text-3xl sm:text-4xl font-bold">3</h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">Industry Internships</p>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800">
              <h3 className="text-emerald-400 text-xl sm:text-2xl font-bold leading-tight">
                Amplemind
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1.5">Full Stack Intern</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}