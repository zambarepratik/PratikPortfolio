import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaAward,
  FaExternalLinkAlt,
  FaTimes,
  FaSearchPlus,
} from "react-icons/fa";

// 1. Image Imports (Path verify kar lein)
import hackonImg from "../../assets/images/certificates/PratikHeckCert.jpg";
import mernImg from "../../assets/images/certificates/mern_cert.jpeg";
import javaImg from "../../assets/images/certificates/java_coding_seekho.jpeg";
import pythonCert from "../../assets/images/certificates/CoreAdvPythonCert.jpeg";
import jsCert from "../../assets/images/certificates/JavaScriptCert.jpeg";
import sparkCert from "../../assets/images/certificates/Spark2026.jpeg";
import speakCert from "../../assets/images/certificates/Speak2025.jpeg";
import cyberCert from "../../assets/images/certificates/CyberSecurityCer.jpeg";
import advJavaCert from "../../assets/images/certificates/AdvJavaProgCert.jpeg";
import posterCert from "../../assets/images/certificates/PosterPresentationCert.jpeg";

// 2. Updated Certificates Data Array
const certificatesData = [
  {
    id: 1,
    title: "SPARK-2026 Paper Presentation",
    issuer: "K.D.K. College of Engineering, Nagpur",
    date: "27th April 2026",
    credentialUrl: "#",
    image: sparkCert,
    skills: ["Minutes AI", "Offline AI", "Transcription", "Summarization"],
  },
  {
    id: 2,
    title: "HACKON-2025 Achievement",
    issuer: "GDGC, GCOEN Nagpur",
    date: "21st Feb 2025",
    credentialUrl: "#",
    image: hackonImg,
    skills: ["Hackathon", "Problem Solving", "Teamwork", "Prototyping"],
  },
  {
    id: 3,
    title: "STANDARDS SPEAK 2025",
    issuer: "K.D.K. College of Engineering, Nagpur",
    date: "28th March 2025",
    credentialUrl: "#",
    image: speakCert,
    skills: ["BIS Quest", "Public Speaking", "Standards Club"],
  },
  {
    id: 4,
    title: "MERN Stack Developer Training",
    issuer: "Coding Seekho (ISO Certified)",
    date: "30th May 2025",
    credentialUrl: "#",
    image: mernImg,
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
  },
  {
    id: 5,
    title: "Python (Core + Adv) Certification",
    issuer: "Info Planet, Jalgaon",
    date: "22nd July 2024",
    credentialUrl: "#",
    image: pythonCert,
    skills: ["Python", "Core Python", "Advanced Python", "OOPs"],
  },
  {
    id: 6,
    title: "JavaScript Certification",
    issuer: "Info Planet, Jalgaon",
    date: "14th March 2024",
    credentialUrl: "#",
    image: jsCert,
    skills: ["JavaScript", "ES6+", "DOM Manipulation", "Logic Building"],
  },
  {
    id: 7,
    title: "Cyber Security Intercession Workshop",
    issuer: "KCES's COEM, Jalgaon",
    date: "19th Oct 2023",
    credentialUrl: "#",
    image: cyberCert,
    skills: ["Cyber Security", "Investigation", "Network Security"],
  },
  {
    id: 8,
    title: "Advanced Java Programming Workshop",
    issuer: "KCES's COEM, Jalgaon",
    date: "16th - 18th Oct 2023",
    credentialUrl: "#",
    image: advJavaCert,
    skills: ["Advanced Java", "Servlets", "JSP", "OOPs"],
  },
  {
    id: 9,
    title: "Six Weeks Industrial Training",
    issuer: "Sumago Infotech Pvt. Ltd.",
    date: "June - July 2023",
    credentialUrl: "#",
    image: javaImg,
    skills: ["Core Java", "Software Development", "OOPs", "Database"],
  },
  {
    id: 10,
    title: "Poster Presentation Competition",
    issuer: "KCES's COEM, Jalgaon",
    date: "15th Sept 2023",
    credentialUrl: "#",
    image: posterCert,
    skills: ["Engineers Day", "Technical Poster", "Presentation"],
  },
];

const CertificateModal = ({ cert, onClose }) => {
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full p-5 md:p-7 relative shadow-2xl flex flex-col items-center max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full border border-slate-700 transition-all z-10"
        >
          <FaTimes className="text-sm" />
        </button>

        {/* Modal Title */}
        <div className="text-center w-full pr-8 mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
            {cert.title}
          </h3>
          <p className="text-cyan-400 text-xs md:text-sm font-medium">
            Issued by <span className="font-semibold">{cert.issuer}</span> ({cert.date})
          </p>
        </div>

        {/* Certificate Preview Image */}
        <div className="w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800 mb-5 flex justify-center max-h-[55vh]">
          {cert.image && (
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-auto object-contain max-h-[55vh]"
              loading="lazy"
            />
          )}
        </div>

        {/* Action / Credential Info */}
        <div className="flex items-center justify-between w-full pt-3 border-t border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-medium text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
              >
                {skill}
              </span>
            ))}
          </div>

          {cert.credentialUrl !== "#" ? (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors shrink-0"
            >
              <FaExternalLinkAlt /> Verify Credential
            </a>
          ) : (
            <span className="text-[11px] text-slate-500 font-medium shrink-0">
              Verified Certificate
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      className="py-12 sm:py-16 border-t border-slate-800/60 text-slate-100 scroll-mt-20 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold mb-3">
            <FaAward className="text-cyan-400" /> Recognitions & Credentials
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-2 tracking-tight text-white">
            Honors & <span className="text-cyan-400">Certifications</span>
          </h2>
          <div className="h-1 w-12 bg-cyan-500 rounded-full mx-auto mb-3" />
          <p className="text-slate-400 max-w-md mx-auto text-xs sm:text-sm leading-relaxed">
            Professional certifications, industrial training, and hackathon achievements.
          </p>
        </div>

        {/* Grid Layout: 4 items per row on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certificatesData.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="group relative bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image Card Thumbnail */}
                <div className="relative w-full h-40 bg-slate-950 overflow-hidden border-b border-slate-800">
                  {cert.image && (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

                  {/* Date Badge */}
                  <span className="absolute top-3 right-3 text-[10px] font-bold text-slate-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-slate-800">
                    {cert.date}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wide mb-1 truncate">
                    {cert.issuer}
                  </p>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug line-clamp-2">
                    {cert.title}
                  </h3>
                </div>
              </div>

              {/* Footer / Skills */}
              <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-2">
                <div className="flex flex-wrap gap-1">
                  {cert.skills.slice(0, 2).map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-medium text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 2 && (
                    <span className="text-[10px] font-medium text-cyan-400 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                      +{cert.skills.length - 2}
                    </span>
                  )}
                </div>

                <button className="text-xs font-semibold text-cyan-400 flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <FaSearchPlus className="text-[10px]" /> View
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertificateModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;