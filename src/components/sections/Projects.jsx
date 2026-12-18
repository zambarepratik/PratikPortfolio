import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
  FaTimes,
  FaInfoCircle,
  FaCogs,
  FaRocket,
  FaFolder,
  FaCheckCircle,
} from "react-icons/fa";

const projectsData = [
  {
    id: 1,
    title: "AI Interview Agent",
    isFeatured: true,
    tagline: "Voice-Powered AI Technical Interview Simulator",
    shortDescription:
      "An AI platform that simulates real-time technical interviews using FastAPI, Gemini API, and Voice Recognition to provide instant feedback.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    techStack: [
      "React.js",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Gemini API",
      "Speech-to-Text",
    ],
    githubUrl: "https://github.com/zambarepratik",
    liveDemoUrl: "#",
    details: {
      overview:
        "AI Interview Agent acts as a virtual technical interviewer that tests candidate knowledge through interactive voice conversations and provides automated scoring.",
      howItWorks: [
        "User selects their desired tech stack and job role on the interactive dashboard.",
        "System initiates a real-time voice interview using Text-to-Speech (TTS) engine.",
        "Candidate answers questions using their microphone, processed instantly via Speech Recognition.",
        "Google Gemini AI analyzes candidate responses for technical accuracy, clarity, and depth.",
        "Generates a detailed performance report with scores, feedback, and improvement areas.",
      ],
      features: [
        "Interactive Voice & Speech Input",
        "AI Evaluation with Performance Analytics",
        "Secure User Authentication & Session History",
        "Responsive Dashboard with Detailed Reports",
      ],
    },
  },
  {
    id: 2,
    title: "Personal Transaction Manager",
    isFeatured: false,
    tagline: "Full-Stack Finance & Expense Tracking Engine",
    shortDescription:
      "A full-stack personal finance web app to track income and expenses securely using JWT authentication and PostgreSQL database.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT Auth",
    ],
    githubUrl: "https://github.com/zambarepratik/expense-tracker-ownapi-backend",
    liveDemoUrl: "https://expense-tracker-frontend-1fy0.onrender.com/",
    details: {
      overview:
        "A full-stack financial dashboard designed to help users budget, track spending habits, and secure financial records across devices.",
      howItWorks: [
        "Users log in securely using encrypted JWT tokens.",
        "Add, edit, or categorize transactions into Income and Expense streams.",
        "Express REST APIs communicate with PostgreSQL database to run optimized SQL queries.",
        "Visual graphs and summaries show real-time budget balances and analytics.",
      ],
      features: [
        "JWT Encrypted Passwords & Protected Routes",
        "Full CRUD (Create, Read, Update, Delete) Transactions",
        "Relational Schema for High Data Integrity",
        "Clean, Mobile-Friendly Responsive Layout",
      ],
    },
  },
  {
    id: 3,
    title: "AI Speech-to-Text Assistant",
    isFeatured: false,
    tagline: "High-Speed Real-Time Audio Transcription App",
    shortDescription:
      "Converts live speech and uploaded audio files into accurate text instantly using Deepgram API's high-speed AI models.",
    image:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
    techStack: ["React.js", "JavaScript", "Deepgram API", "HTML5", "CSS3"],
    githubUrl: "https://github.com/zambarepratik/SpeechToText",
    liveDemoUrl: "https://speech-to-text-9xxatle3d-pratik-587d.vercel.app/",
    details: {
      overview:
        "An AI speech recognition utility built for instant transcription of spoken words or recorded voice files into text format.",
      howItWorks: [
        "User records live voice via browser microphone or uploads pre-recorded audio files.",
        "Audio stream is streamed to Deepgram AI model via API for real-time transcription.",
        "Generates clean text with automatic punctuation and fast turnarounds.",
        "User can copy text to clipboard or edit the output directly in the editor.",
      ],
      features: [
        "Real-Time WebRTC Audio Capture",
        "File Support (MP3, WAV, WebM)",
        "Deepgram AI Integration",
        "One-Click Copy & Clear Actions",
      ],
    },
  },
];

const ProjectCard = ({ project, onSelect }) => {
  const isDemoAvailable = project.liveDemoUrl && project.liveDemoUrl !== "#";

  return (
    <div
      className={`group relative bg-slate-900 border rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
        project.isFeatured
          ? "border-cyan-500/40"
          : "border-slate-800 hover:border-cyan-500/30"
      }`}
    >
      {/* Top Accent Line */}
      {project.isFeatured ? (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 z-20" />
      ) : (
        <div className="absolute inset-x-0 top-0 h-[1px] bg-slate-800 group-hover:bg-cyan-500/50 transition-colors" />
      )}

      <div>
        {/* Card Header & Image */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

          {project.isFeatured && (
            <div className="absolute top-3 left-3 bg-cyan-500 text-slate-950 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
              <FaStar className="text-[10px]" /> Featured Project
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-cyan-400 font-medium mt-1 mb-3 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            {project.tagline}
          </p>
          <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-semibold text-cyan-300 bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            onClick={() => onSelect(project)}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-cyan-400 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <FaInfoCircle className="text-sm" /> Architecture & Details
          </button>
        </div>
      </div>

      {/* Card Actions */}
      <div className="p-6 pt-0 border-t border-slate-800/80 mt-auto flex items-center gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold transition-colors"
        >
          <FaGithub className="text-sm" /> Code
        </a>

        {isDemoAvailable ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
          >
            <FaExternalLinkAlt className="text-xs" /> Live Demo
          </a>
        ) : (
          <span className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/40 text-slate-600 border border-slate-800/50 text-xs font-semibold cursor-not-allowed">
            Demo Soon
          </span>
        )}
      </div>
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const isDemoAvailable = project.liveDemoUrl && project.liveDemoUrl !== "#";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 md:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full border border-slate-700 transition-colors"
        >
          <FaTimes />
        </button>

        <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-md inline-block">
          Project Architecture
        </span>
        <h3 className="text-2xl font-bold text-white mt-3">{project.title}</h3>
        <p className="text-xs md:text-sm text-cyan-300 mb-5 font-medium">
          {project.tagline}
        </p>

        <p className="text-slate-300 text-sm leading-relaxed mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
          {project.details.overview}
        </p>

        {/* Step-by-Step Details */}
        <div className="mb-6">
          <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
            <FaCogs className="text-cyan-400" /> How It Works Step-by-Step
          </h4>
          <div className="space-y-2">
            {project.details.howItWorks.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs md:text-sm text-slate-300"
              >
                <span className="bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded text-xs shrink-0 border border-cyan-500/20">
                  Step {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
            <FaRocket className="text-cyan-400" /> Key Features
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {project.details.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800"
              >
                <FaCheckCircle className="text-cyan-400 shrink-0 text-sm" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors"
          >
            <FaGithub /> View Source Code
          </a>
          {isDemoAvailable ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
            >
              <FaExternalLinkAlt /> Open Live Demo
            </a>
          ) : (
            <span className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800/40 text-slate-600 text-xs font-semibold cursor-not-allowed">
              Demo Coming Soon
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-16 text-slate-100 scroll-mt-20 relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold mb-3">
            <FaFolder className="text-cyan-400" /> Portfolio & Builds
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-3 tracking-tight text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="h-1 w-12 bg-cyan-500 rounded mx-auto mb-4" />
          <p className="text-slate-400 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Click "Architecture & Details" on any project to explore its full technical breakdown and system workflows.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Detail Modal View */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;