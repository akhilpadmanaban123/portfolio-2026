"use client";
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Terminal, Code2, Brain, Github, Linkedin, Youtube,
  ExternalLink, ChevronRight, Trophy, Keyboard, Zap, Activity,
  BookOpen, Rocket, ArrowUpRight, Cpu, Layers, Battery, Globe,
  PlayCircle
} from 'lucide-react';

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* --- PROGRESS BAR --- */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 origin-left z-[100]" style={{ scaleX }} />

      {/* --- BACKGROUND GRID OVERLAY --- */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#1e293b 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      {/* --- HUD HEADER --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 font-bold">
            AP
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-bold text-sm tracking-widest">AKHIL_PADMANABAN</div>
            <div className="text-[10px] text-cyan-500 font-mono tracking-tighter">STATUS: ADAPTIVE_MODE_ON</div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex gap-8 text-[11px] font-mono uppercase tracking-widest text-slate-500">
            <a href="#experience" className="hover:text-cyan-400 transition-colors">01. Trajectory</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">02. Capabilities</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">03. Lab</a>
          </div>
          <div className="h-4 w-px bg-white/10 mx-2 hidden lg:block" />
          <div className="flex gap-4 items-center">
            <a href="https://github.com" target="_blank" className="hover:text-cyan-400"><Github size={18} /></a>
            <a href="https://linkedin.com/in/akhil-p-6a42161b9" target="_blank" className="hover:text-cyan-400"><Linkedin size={18} /></a>
            <a href="https://leetcode.com/u/AkhilPadmanaban123/" target="_blank" className="hover:text-cyan-400"><Activity size={18} /></a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-40">

        {/* --- HERO: THE ADAPTIVE STATEMENT --- */}
        {/* --- HERO: THE ADAPTIVE STATEMENT --- */}
        <section className="mb-32 pt-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* LEFT SIDE: TEXT */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <div className="flex items-center gap-2 text-cyan-500 font-mono text-sm mb-6">
                <span className="w-8 h-px bg-cyan-500/50" />
                SOLVING_COMPLEXITY_AT_SPEED
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
                Akhil <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 italic">Padmanaban</span>.
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed mb-10 font-light">
                Software Engineer at <a href="https://www.icumed.com/" target="_blank" className="text-white border-b border-cyan-500 hover:bg-cyan-500/10 transition-all px-1">ICU Medical</a>.
                "I specialize in engineering agility. My core skill is learning: I dissect new architectures and deliver value in weeks, regardless of the tech stack or domain."
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#experience" className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2">
                  VIEW CAREER LOG <ChevronRight size={18} />
                </a>
                <a href="https://medium.com/@codeitup1234" target="_blank" className="border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2">
                  READ ARTICLES <BookOpen size={18} />
                </a>
              </div>
            </motion.div>

            {/* RIGHT SIDE: IMAGE FRAME */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full md:w-[400px] relative"
            >
              {/* DECORATIVE GLOW BEHIND */}
              <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full" />
              
              {/* TECH FRAME CONTAINER */}
              <div className="relative z-10 p-2 bg-slate-900/50 border border-cyan-500/30 rounded-3xl backdrop-blur-sm">
                
                {/* CORNER ACCENTS */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-cyan-500 rounded-tl-xl" />
                <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-cyan-500 rounded-tr-xl" />
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-cyan-500 rounded-bl-xl" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-cyan-500 rounded-br-xl" />

                {/* IMAGE GOES HERE */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-800">
                   {/* REPLACE THE SRC BELOW WITH YOUR IMAGE PATH.
                      Example: src="/profile.png" if the file is in the public folder.
                   */}
                   <img 
                    src="/profile.png" 
                    alt="Akhil Padmanaban" 
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity hover:scale-105 duration-500"
                   />
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* --- PERFORMANCE & SOCIAL MODULES (UPDATED GRID) --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-40">
          
          {/* 1. LEETCODE CARD (NEW) */}
          <a href="https://leetcode.com/u/AkhilPadmanaban123/" target="_blank" className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-orange-500/30 transition-all cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Activity size={80} /></div>
            <Activity className="text-orange-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">Active Solver</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono group-hover:text-orange-400 transition-colors">LeetCode Profile</div>
          </a>

          {/* 2. YOUTUBE CARD (NEW) */}
          <a href="https://www.youtube.com/@codewasepic9114" target="_blank" className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-red-500/30 transition-all cursor-pointer relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Youtube size={80} /></div>
            <Youtube className="text-red-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">Code Was Epic</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono group-hover:text-red-400 transition-colors">Content Creator</div>
          </a>

           {/* 3. TYPING SPEED */}
           <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-cyan-500/30 transition-all">
            <Keyboard className="text-cyan-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">114 WPM</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">Typing Speed</div>
          </div>

          {/* 4. ICU SPECIALIZATION */}
          <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-yellow-500/30 transition-all">
            <Battery className="text-yellow-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">Power Team</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">ICU Medical Focus</div>
          </div>

          {/* 5. FAST TRACK */}
          <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-emerald-500/30 transition-all">
            <Rocket className="text-emerald-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">Fast-Track</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">Intern to FTE Speed</div>
          </div>

          {/* 6. HACKATHON */}
          <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl group hover:border-blue-500/30 transition-all">
            <Trophy className="text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
            <div className="text-3xl font-black text-white mb-1">Top 5/500</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">SIH Hackathon</div>
          </div>

        </section>

        {/* --- THE TRAJECTORY (CAREER) --- */}
        <section id="experience" className="mb-40 scroll-mt-32">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3 sticky top-32 h-fit">
              <h2 className="text-5xl font-black text-white mb-6">Career <br /> <span className="text-cyan-500">Trajectory</span></h2>
              <p className="text-slate-500 mb-8 leading-relaxed">Evidence of rapid adaptability: Moving from Python to C++, and Intern to SWE in record time.</p>
              <div className="hidden md:block w-px h-64 bg-gradient-to-b from-cyan-500 to-transparent ml-4" />
            </div>

            <div className="md:w-2/3 space-y-24">
              {/* SWE I */}
              <div className="group relative">
                <div className="text-cyan-500 font-mono text-sm mb-4">JUNE 2025 - PRESENT</div>
                <h3 className="text-3xl font-bold text-white mb-2">Software Engineer I</h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm font-bold mb-6">
                  <Globe size={14} /> ICU MEDICAL | Power & Battery Team
                </div>
                <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl mb-6">
                  <div className="text-cyan-400 font-bold mb-4 flex items-center gap-2">
                    <Zap size={16} /> ARCHITECTURAL INNOVATION
                  </div>
                  <ul className="text-slate-300 text-sm leading-relaxed space-y-3 list-disc pl-5 marker:text-cyan-500/50">
                    <li>
                      Designed and implemented a software-side mitigation for{" "}
                      <span className="text-cyan-200 font-bold underline">
                        8-pin battery configuration failures
                      </span>
                      , preventing abrupt pump shutdowns.
                    </li>
                    <li>
                      Delivered production-ready fault detection logic within a{" "}
                      <span className="text-white font-bold">2-week critical deadline</span>, ensuring release safety.
                    </li>
                    <li>
                      Resolved critical on-market power anomalies by developing robust algorithms to distinguish between signal faults and true disconnections.
                    </li>
                    <li>
                      Conducted rapid root-cause analysis and collaborated with hardware engineers to stabilize the system's most high-safety modules.
                    </li>
                  </ul>
                </div>
              </div>

              {/* GET */}
              <div className="group relative opacity-70 hover:opacity-100 transition-opacity">
                <div className="text-slate-500 font-mono text-sm mb-4">JUNE 2024 - JUNE 2025</div>
                <h3 className="text-3xl font-bold text-white mb-2">Graduate Engineer Trainee (C++)</h3>
                <div className="p-4 border-l-2 border-slate-700 bg-white/5 rounded-r-xl mb-6">
                  <ul className="text-slate-400 text-sm leading-relaxed space-y-2 list-disc pl-5 marker:text-slate-600">
                    <li>
                      Rapidly transitioned from a Python-primary background to{" "}
                      <span className="text-white font-bold">C++ within weeks</span>.
                    </li>
                    <li>
                      Resolved <span className="text-white font-bold">25+ critical Software Change Requests</span> and UI bugs.
                    </li>
                    <li>
                      Optimized interface logic and stability across{" "}
                      <span className="text-white font-bold">30+ screens</span> for Medfusion 5K devices.
                    </li>
                  </ul>
                </div>
              </div>

              {/* INTERN */}
              <div className="group relative opacity-70 hover:opacity-100 transition-opacity">
                <div className="text-slate-500 font-mono text-sm mb-4">JAN 2024 - JUNE 2024</div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-white">Embedded Systems Intern</h3>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-500 text-[10px] font-bold rounded-full">EARLY CONVERSION (4 MONTHS)</span>
                </div>
                <ul className="text-slate-500 text-sm leading-relaxed space-y-2 list-disc pl-5 marker:text-emerald-500/50">
                  <li>
                    Achieved <span className="text-white font-bold">FTE conversion within 4 months</span> (ahead of schedule) due to outstanding technical performance.
                  </li>
                  <li>
                    Engineered automated validation for <span className="text-white font-bold">3,000+ scripts</span>, identifying 10+ high-impact crash scenarios.
                  </li>
                  <li>
                    Optimized verification workflows, reducing manual testing time by <span className="text-white font-bold">40%</span>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- CAPABILITIES (SKILLS) --- */}
        <section id="skills" className="mb-40 scroll-mt-32">
          <h2 className="text-4xl font-black text-white mb-16 text-center underline decoration-cyan-500/30 underline-offset-8">Core_Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
              <Code2 className="text-cyan-500 mb-6" size={32} />
              <h4 className="text-white font-bold text-xl mb-4">Languages</h4>
              <ul className="space-y-3 text-slate-400 font-mono text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Python</span><span className="text-cyan-400 italic">Advanced</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>C++</span><span className="text-cyan-400 italic">Core / Firmware</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>MySQL/MongoDB</span><span className="text-cyan-400 italic">Database</span></li>
              </ul>
            </div>
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
              <Brain className="text-emerald-500 mb-6" size={32} />
              <h4 className="text-white font-bold text-xl mb-4">AI / ML Tech</h4>
              <ul className="space-y-3 text-slate-400 font-mono text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>LangChain</span><span className="text-emerald-400">Agentic RAG</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>LLM Orchestration</span><span className="text-emerald-400">Qwen/Ollama</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Computer Vision</span><span className="text-emerald-400">OpenCV</span></li>
              </ul>
            </div>
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5">
              <Layers className="text-blue-500 mb-6" size={32} />
              <h4 className="text-white font-bold text-xl mb-4">Frameworks & Tools</h4>
              <ul className="space-y-3 text-slate-400 font-mono text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>FastAPI / Flask</span><span className="text-blue-400 italic">Backend</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Jenkins / Pytest</span><span className="text-blue-400 italic">DevOps/QA</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>LanceDB</span><span className="text-blue-400 italic">VectorDB</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- THE LAB (PROJECTS) --- */}
        <section id="projects" className="mb-40 scroll-mt-32">
          <h2 className="text-4xl font-black text-white mb-16">Innovation_Log</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* PROJECT 1 */}
            <div className="group bg-slate-900/40 p-10 rounded-[2.5rem] border border-white/5 hover:border-cyan-500/50 transition-all relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all" />
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-500"><Brain size={24} /></div>
                <a href="https://github.com" className="text-slate-500 hover:text-white transition-colors"><ArrowUpRight size={24} /></a>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">P&B Sentinel Agent</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Revolutionized log analysis by mapping 3,00,000+ power logs to C++ source code using RAG pipelines.
                Identified firmware root causes automatically, reducing manual investigation noise by 95%.
              </p>
              <div className="flex gap-2">
                {["QWEN_LLM", "LANCEDB", "RAG"].map(t => <span key={t} className="text-[10px] font-mono border border-cyan-500/30 text-cyan-500 px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>

            {/* PROJECT 2 */}
            <div className="group bg-slate-900/40 p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/50 transition-all relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500"><Cpu size={24} /></div>
                <a href="https://github.com" className="text-slate-500 hover:text-white transition-colors"><ArrowUpRight size={24} /></a>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">ProctoGuard AI</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Advanced examination proctoring suite utilizing OpenCV for facial recognition and keystroke pattern mapping.
                Ranked in the <span className="text-white font-bold">Top 5 nationwide (SIH)</span>.
              </p>
              <div className="flex gap-2">
                {["OPENCV", "FACE_RECOGNITION", "PYTHON"].map(t => <span key={t} className="text-[10px] font-mono border border-blue-500/30 text-blue-500 px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* --- FOOTER / TRANSMISSION --- */}
        <footer className="pb-20 border-t border-white/5 pt-20 text-center">
          <div className="text-cyan-500 font-mono text-xs mb-4 tracking-[0.5em] uppercase">END_OF_TRANSMISSION</div>
          <h2 className="text-white font-black text-4xl mb-10">Let's build something <span className="italic">exceptional</span>.</h2>
          <div className="flex justify-center gap-8 text-slate-500">
            <a href="mailto:akhilpadmanaban123@gmail.com" className="hover:text-cyan-400 underline decoration-cyan-500/20">Email</a>
            <a href="https://linkedin.com/in/akhil-p-6a42161b9" className="hover:text-cyan-400 underline decoration-cyan-500/20">LinkedIn</a>
            <a href="https://www.youtube.com/@codewasepic9114" className="hover:text-cyan-400 underline decoration-cyan-500/20">YouTube</a>
          </div>
        </footer>
      </main>
    </div>
  );
}