"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "./portfolioData";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.05 } },
  viewport: { once: true }
};

export default function Home() {
  const [showContactInfo, setShowContactInfo] = useState(false);

  return (
    <div className="relative bg-neutral-950 text-neutral-100 min-h-screen font-sans selection:bg-emerald-500 selection:text-neutral-950 overflow-x-hidden">
      
      {/* Background Decorative Mesh Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-blue-900/10 blur-[140px]" />
      </div>

      {/* Floating Dynamic Navigation Capsule */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex justify-center pointer-events-none w-full max-w-md px-4">
        <ul className="flex items-center justify-between w-full bg-neutral-900/60 backdrop-blur-xl border border-neutral-800/80 p-1.5 rounded-full pointer-events-auto shadow-2xl shadow-black/40">
          {['home', 'about', 'projects', 'experience'].map((item) => (
            <li key={item} className="flex-1 text-center">
              <a
                href={`#${item}`}
                onClick={(e) => { 
                  e.preventDefault(); 
                  document.getElementById(item)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); 
                }}
                className="block text-[10px] uppercase tracking-widest text-neutral-400 hover:text-white py-2 rounded-full transition-all hover:bg-neutral-800/50 font-medium"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero / Header Section */}
      <header id="home" className="relative z-10 min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-32 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative max-w-5xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 font-mono text-[10px] tracking-[0.2em] mb-8 uppercase animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Immediately Available
          </span>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-6 text-white leading-[1.1] whitespace-nowrap">
            {portfolioData.name}
          </h1>

          <h2 className="text-emerald-400 font-mono text-md sm:text-lg tracking-widest mb-6 uppercase">
            {portfolioData.title}
          </h2>
          
          <p className="text-xl sm:text-2xl text-neutral-400 max-w-3xl font-light leading-relaxed mb-12">
            {portfolioData.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4">
          <motion.a
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.98 }}
  href={portfolioData.resumeUrl}
  onClick={(e) => {
    // Prevent standard navigation behavior that causes the grey overlay lock
    e.preventDefault();
    
    // Programmatically trigger an invisible download channel
    const link = document.createElement("a");
    link.href = portfolioData.resumeUrl;
    link.setAttribute("download", "Shimcy_KM_Resume.pdf");
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }}
  className="px-8 py-4 bg-transparent border border-emerald-500 text-emerald-500 font-bold rounded-full hover:bg-emerald-500 hover:text-white transition-colors shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 text-center min-w-[160px] cursor-pointer"
>
   RESUME
</motion.a>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowContactInfo(!showContactInfo)}
              className={`px-8 py-4 rounded-full font-bold min-w-[160px] transition-colors ${showContactInfo ? 'bg-emerald-500 text-white border border-emerald-500' : 'bg-transparent border border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white'}`}
            >
              {"CONTACT ME"}
            </motion.button>
          </div>
        </motion.div>

        {/* Contact Dropdown Area */}
       {/* Compact Vertical Contact Dashboard with Reactive Hover Indicators */}
<AnimatePresence>
  {showContactInfo && (
    <motion.section 
      initial={{ opacity: 0, height: 0, marginTop: 0 }}
      animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
      exit={{ opacity: 0, height: 0, marginTop: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="overflow-hidden max-w-md w-full"
    >
      <div className="rounded-2xl border border-neutral-900 bg-neutral-900/30 backdrop-blur-md p-4 space-y-1 shadow-xl">
        
        {/* Email Row */}
        <a 
          href={`mailto:${portfolioData.email}`} 
          className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-neutral-900/60 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 group-hover:bg-emerald-500 group-hover:scale-110 transition-all duration-200" />
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Email</span>
          </div>
          <span className="text-sm font-mono text-neutral-300 group-hover:text-emerald-400 transition-colors">
            {portfolioData.email}
          </span>
        </a>

        {/* Phone Row */}
        <a 
          href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`} 
          className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-neutral-900/60 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 group-hover:bg-emerald-500 group-hover:scale-110 transition-all duration-200" />
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Phone</span>
          </div>
          <span className="text-sm font-mono text-neutral-300 group-hover:text-emerald-400 transition-colors">
            {portfolioData.phone}
          </span>
        </a>

        {/* LinkedIn Row */}
        <a 
          href={portfolioData.linkedInUrl} 
          target="_blank" 
          rel="noreferrer" 
          className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-neutral-900/60 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 group-hover:bg-emerald-500 group-hover:scale-110 transition-all duration-200" />
            <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">LinkedIn</span>
          </div>
          <span className="text-sm font-mono text-neutral-300 group-hover:text-emerald-400 transition-colors flex items-center gap-1">
            {portfolioData.linkedInUser}
            <span className="text-[10px] text-neutral-600 group-hover:text-emerald-400 transition-colors">↗</span>
          </span>
        </a>

      </div>
    </motion.section>
  )}
</AnimatePresence>
      </header>

      {/* About Profile Section */}
      <section id="about" className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 relative z-10 border-t border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div>
            <span className="text-xs font-mono text-emerald-500 uppercase tracking-[0.3em] block mb-3">01 // Profile</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">About Me</h2>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {portfolioData.aboutMe.map((paragraph, index) => (
              <p key={index} className="text-lg sm:text-xl text-neutral-400 font-light leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities System */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 relative z-10 border-t border-neutral-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono text-emerald-500 uppercase tracking-[0.3em] block mb-3">02 // Capabilities</span>
            <h2 className="text-4xl font-bold text-white tracking-tight">Skills & Expertise</h2>
          </div>
        </div>
        <motion.div 
          variants={staggerContainer} 
          initial="initial" 
          whileInView="whileInView" 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
        >
          {Object.entries(portfolioData.skills).map(([category, skillArray]) => (
            <motion.div key={category} variants={fadeInUp} className="flex flex-col">
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider font-mono text-neutral-200 border-b border-neutral-900 pb-2">
                {category.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillArray.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 text-xs font-mono bg-neutral-900/60 border border-neutral-800/60 text-neutral-300 rounded-lg hover:border-emerald-500/40 hover:text-emerald-400 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Projects Grid System */}
      <section id="projects" className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 relative z-10 border-t border-neutral-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono text-emerald-500 uppercase tracking-[0.3em] block mb-3">03 // Case Studies</span>
            <h2 className="text-4xl font-bold text-white tracking-tight">Selected Works</h2>
          </div>
          <span className="text-xs font-mono text-neutral-500">{portfolioData.projects.length} Production Systems Loaded</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              initial="initial"
              whileInView="whileInView"
              whileHover={{ y: -6 }}
              className="group relative bg-neutral-900/20 border border-neutral-900 hover:border-neutral-800/80 hover:bg-neutral-900/40 p-6 sm:p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="text-[10px] font-mono font-medium tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-2.5 py-1 rounded-md uppercase">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-neutral-500">
                    {project.role}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                
                <span className="text-[10px] font-mono tracking-wide text-neutral-500 block mb-4 uppercase">
                  {project.architecture}
                </span>
                
                <p className="text-sm text-neutral-400 leading-relaxed font-light mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-900/60">
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="text-[10px] font-mono text-neutral-500 bg-neutral-950/60 px-2 py-0.5 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Professional History Timeline */}
      <section id="experience" className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 relative z-10 border-t border-neutral-900">
        <span className="text-xs font-mono text-emerald-500 uppercase tracking-[0.3em] block mb-16">04 // Narrative</span>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight sticky top-28">Professional History</h2>
          </div>
          <div className="lg:col-span-2 space-y-12">
            {portfolioData.experience.map((job, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                className="relative pl-6 sm:pl-8 border-l border-neutral-800 group"
              >
                <div className="absolute w-2.5 h-2.5 bg-neutral-900 border border-neutral-700 rounded-full -left-[6px] top-1.5 group-hover:border-emerald-400 group-hover:bg-emerald-500 transition-colors duration-300" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{job.role}</h3>
                  <span className="text-xs font-mono text-neutral-500">{job.period}</span>
                </div>

                <h4 className="text-sm text-emerald-400/90 font-mono tracking-wide mb-6">
                  {job.company} <span className="text-neutral-600 font-sans mx-1.5">•</span> <span className="text-neutral-400 font-sans font-normal">{job.location}</span>
                </h4>

                <ul className="space-y-3 max-w-3xl">
                  {job.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="text-sm text-neutral-400 font-light leading-relaxed flex items-start gap-3">
                      <span className="text-emerald-500/70 shrink-0 mt-1">↳</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials System */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-24 pb-32 relative z-10 border-t border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <span className="text-xs font-mono text-emerald-500 uppercase tracking-[0.3em] block mb-3">05 // Credentials</span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Certifications</h2>
          </div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioData.certifications.map((cert, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="whileInView"
                  className="p-5 bg-neutral-900/30 border border-neutral-900 rounded-xl flex items-start gap-4 hover:border-neutral-800 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/40 border border-emerald-900/50 text-emerald-400 flex items-center justify-center shrink-0 font-mono text-xs">
                    ✓
                  </div>
                  <span className="text-sm text-neutral-300 font-light leading-snug">{cert.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}