import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
  FaGraduationCap,
  FaEnvelope,
} from "react-icons/fa";
import profileImage from "../../assets/images/profilephoto.png";

const socialLinks = {
  github: "https://github.com/zambarepratik",
  linkedin: "https://www.linkedin.com/in/pratik-zambare",
  resume: "/resume/Pratik_Zambare_Resume.pdf",
  email: "mailto:zambarepratik@gmail.com",
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center py-20 lg:py-16 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ================= LEFT COLUMN (Circular Photo + Role Underneath) ================= */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            
            {/* Circle Photo with Subtle Ring */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-cyan-500/25 via-indigo-500/15 to-purple-500/25 blur-xl pointer-events-none" />
              
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-slate-900 border-2 border-slate-800 shadow-2xl flex items-center justify-center">
                <img
                  src={profileImage}
                  alt="Pratik Zambare"
                  className="w-full h-full rounded-full object-cover object-top border border-cyan-500/30"
                />
              </div>
            </div>

            {/* Subtitle / Role Underneath Photo */}
            <div className="mt-6 text-center max-w-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-wide">
                Full Stack &amp; Backend Developer
              </h3>
              <p className="text-sm sm:text-base text-slate-300 mt-1.5 font-medium">
                Full Stack Developer Intern @ Amplemind Technology Pvt. Ltd., Nagpur
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Ex-Project Trainee @ ITNetworkZ &amp; Web Dev Intern @ Labmentix
              </p>
            </div>

          </div>

          {/* ================= RIGHT COLUMN (Title + Grounded Resume Highlights) ================= */}
          <div className="md:col-span-7 flex flex-col items-start">
            
            {/* Main Name Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I&apos;m <span className="text-cyan-400">Pratik Zambare</span>
            </h1>

            {/* Education Tagline */}
            <p className="text-base sm:text-lg font-semibold text-slate-300 mt-2 mb-6 flex items-center gap-2.5">
              <FaGraduationCap className="text-cyan-400 text-xl shrink-0" />
              <span>B.Tech in Computer Science &amp; Engineering, KDKCE Nagpur (2027)</span>
            </p>

            {/* Honest, Resume-Backed Bullet Highlights */}
            <ul className="space-y-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
              
              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">Current Role:</strong> Full Stack Developer Intern at Amplemind Technology Pvt. Ltd., Nagpur.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">Prior Internships:</strong> Project Trainee Intern at ITNetworkZ Infrastructure (React, C#, .NET, SQL) &amp; 6-Month Web Dev Intern at Labmentix Pvt. Ltd. (built 2 full-stack apps &amp; 8 REST APIs).
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">AI &amp; Backend Project:</strong> Built AI Interview Agent using FastAPI, React.js, PostgreSQL (6 tables), and Gemini AI with 10+ REST endpoints.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">Full-Stack &amp; Cloud:</strong> Developed Personal Transaction Manager (8 REST APIs, 5 PostgreSQL tables) deployed on Render Cloud with GitHub CI/CD.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">Core Stack:</strong> Python, JavaScript, C#, FastAPI, Node.js, Express.js, ASP.NET Core, React.js, PostgreSQL, Supabase.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                <span>
                  <strong className="text-white">Campus Roles &amp; Events:</strong> Website Head (Pixel Committee), Technical Head (SAC), GDG Hackathon participant &amp; 2nd Place in Poster Presentation.
                </span>
              </li>

            </ul>

            {/* Action Buttons + Social Icons Row */}
            <div className="flex flex-wrap items-center justify-between gap-5 mt-8 w-full">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm sm:text-base transition-all shadow-lg shadow-cyan-500/20"
                >
                  <span>View Projects</span>
                  <FaArrowRight className="text-xs" />
                </a>

                <a
                  href={socialLinks.resume}
                  download
                  className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm sm:text-base transition-all"
                >
                  <FaDownload className="text-xs text-cyan-400" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Round Social Icons Row */}
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 text-lg transition-all"
                >
                  <FaGithub />
                </a>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 text-lg transition-all"
                >
                  <FaLinkedin />
                </a>

                <a
                  href={socialLinks.email}
                  aria-label="Email"
                  className="w-11 h-11 rounded-full bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 text-lg transition-all"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}