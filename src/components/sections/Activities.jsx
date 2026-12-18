import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaExpand, FaTrophy } from "react-icons/fa";

// 1. Apne folder me rename ki gayi images ko import karein
import itNetworkzDrive from "../../assets/images/activities/it_networkz_drive.jpeg";
import hackonFrame from "../../assets/images/activities/hackon_frame.jpg";
import hackonTeam from "../../assets/images/activities/hackon_team.jpg";
import sacOutreach from "../../assets/images/activities/sac_outreach.jpeg";
import posterDemo from "../../assets/images/activities/poster_demo.jpeg";
import aptitudeTraining from "../../assets/images/activities/aptitude_training.jpg";
import kdkceTeam from "../../assets/images/activities/kdkce_team.jpeg";
import polytechnicBatch from "../../assets/images/activities/polytechnic_batch.jpeg";

// 2. Real Event & Activity Data
const photoList = [
  {
    id: 1,
    url: itNetworkzDrive,
    title: "IT-NetworkZ Project Trainee Selection",
    category: "Milestone",
    description: "Selected during the exclusive CSE Project Trainee Selection Drive (PTSD) at K.D.K. College of Engineering, Nagpur.",
  },
  {
    id: 2,
    url: hackonFrame,
    title: "HACKON 24-25 Participant",
    category: "Hackathon",
    description: "Represented at GCOEN Nagpur's flagship hackathon, building real-world tech solutions under tight deadlines.",
  },
  {
    id: 3,
    url: hackonTeam,
    title: "Hackathon Squad at GCOEN",
    category: "Teamwork",
    description: "Collaborated with teammates during the 24-hour coding sprint and project evaluation.",
  },
  {
    id: 4,
    url: sacOutreach,
    title: "SAC & CSE Community Outreach",
    category: "Leadership",
    description: "Organized an educational outreach drive at Z.P. Upper Primary School, Hewti with Student Activity Center (SAC), KDKCE.",
  },
  {
    id: 5,
    url: posterDemo,
    title: "Engineers Day Poster Presentation",
    category: "Technical",
    description: "Presenting technical concepts and cyber security awareness models to faculty evaluators at KCES's COEM, Jalgaon.",
  },
  {
    id: 6,
    url: aptitudeTraining,
    title: "Industry Readiness & Training",
    category: "Training",
    description: "Interactive technical and aptitude session at K.D.K. College of Engineering, Nagpur.",
  },
  {
    id: 7,
    url: kdkceTeam,
    title: "CSE Department Core Team",
    category: "Campus Life",
    description: "With faculty coordinators and student committee members at K.D.K. College of Engineering.",
  },
  {
    id: 8,
    url: polytechnicBatch,
    title: "Computer Engineering Batch",
    category: "Alumni",
    description: "Department of Computer Engineering (Polytechnic) batch with HOD and faculty at KCES's COEM, Jalgaon.",
  },
];

const LightboxModal = ({ photo, onClose }) => {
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className="bg-slate-900/95 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 relative shadow-2xl flex flex-col items-center backdrop-blur-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full border border-slate-700/60 transition-colors z-10"
        >
          <FaTimes className="text-base" />
        </button>

        {/* Photo Container */}
        <div className="w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 mb-4 max-h-[55vh] flex justify-center">
          <img
            src={photo.url}
            alt={photo.title}
            className="w-full h-auto object-contain max-h-[55vh]"
          />
        </div>

        {/* Details */}
        <div className="w-full text-left pt-2 border-t border-slate-800/60">
          <span className="text-[11px] font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded-md">
            {photo.category}
          </span>
          <h3 className="text-xl font-bold text-white mt-3">{photo.title}</h3>
          <p className="text-slate-400 text-sm mt-1 leading-relaxed">
            {photo.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Activities = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const duplicatedPhotos = [...photoList, ...photoList];

  return (
    <section
      id="activities"
      className="py-20 bg-transparent border-t border-slate-800/60 overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-semibold mb-4 backdrop-blur-md"
        >
          <FaTrophy className="text-cyan-400" /> Live Activity Stream
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight"
        >
          Event Highlights &{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Campus Life
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 max-w-lg mx-auto text-sm md:text-base leading-relaxed"
        >
          Click any photo to view full image and event details.
        </motion.p>
      </div>

      {/* Infinite Scroll Track */}
      <div className="flex overflow-hidden relative [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]">
        <motion.div
          className="flex gap-6 flex-none pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 38,
            repeat: Infinity,
          }}
        >
          {duplicatedPhotos.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => setSelectedPhoto(item)}
              className="relative w-80 h-56 rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-900/60 backdrop-blur-xl shrink-0 group cursor-pointer hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300"
            >
              {/* Image with object-top so faces never get cropped */}
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />

              {/* Hover Dark Overlay & Expand Icon */}
              <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="p-3 bg-cyan-400 text-slate-950 rounded-full font-bold shadow-lg shadow-cyan-400/20">
                  <FaExpand className="text-sm" />
                </span>
              </div>

              {/* Gradient Bottom Title */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4">
                <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest bg-cyan-950/90 px-2 py-0.5 rounded border border-cyan-800/60">
                  {item.category}
                </span>
                <p className="text-sm font-bold text-white mt-1.5 truncate">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <LightboxModal
            photo={selectedPhoto}
            onClose={() => setSelectedPhoto(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Activities;