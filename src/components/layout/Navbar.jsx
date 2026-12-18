import { useState } from "react";
import { FaDownload, FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
  { name: "Certificates", href: "#certificates"}
];

const resumeUrl = "/resume/Pratik_Zambare_Resume.pdf";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          className="text-xl font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-150"
        >
          Pratik Zambare
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-cyan-400 text-sm font-medium transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Resume Button */}
        <a
          href={resumeUrl}
          download
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors duration-150"
        >
          <FaDownload className="text-xs" />
          <span>Resume</span>
        </a>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white text-lg p-2 transition-colors duration-150"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-cyan-400 text-base font-medium py-1 transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
          <a
            href={resumeUrl}
            download
            className="flex items-center justify-center gap-2 mt-2 px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm"
          >
            <FaDownload className="text-xs" />
            <span>Resume</span>
          </a>
        </div>
      )}
    </header>
  );
}