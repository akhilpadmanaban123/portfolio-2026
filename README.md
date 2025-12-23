This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, Cpu, Code2, Brain, Github, Linkedin, Youtube, 
  ExternalLink, ChevronRight, Trophy, Keyboard, Zap, Activity, 
  BookOpen, Rocket, Award
} from 'lucide-react';

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 font-mono selection:bg-emerald-500/30">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-emerald-500/10 py-4 px-6 flex justify-between items-center">
        <div className="text-emerald-500 font-bold flex items-center gap-2">
          <Terminal size={20} />
          <span>AKHIL_PADMANABAN</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest">
          <a href="#experience" className="hover:text-emerald-500 transition-colors">/Growth_Path</a>
          <a href="#projects" className="hover:text-emerald-500 transition-colors">/AI_Systems</a>
          <a href="#skills" className="hover:text-emerald-500 transition-colors">/Mastery</a>
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" className="hover:text-emerald-500"><Github size={18}/></a>
          <a href="https://linkedin.com/in/akhil-p-6a42161b9" target="_blank" className="hover:text-emerald-500"><Linkedin size={18}/></a>
          <a href="https://medium.com/@codeitup1234" target="_blank" className="hover:text-emerald-500"><BookOpen size={18}/></a>
          <a href="https://leetcode.com/u/AkhilPadmanaban123/" target="_blank" className="hover:text-emerald-500"><Activity size={18}/></a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto pt-32 px-6">
        
        {/* --- HERO --- */}
        <header className="mb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6 text-emerald-500 border border-emerald-500/20 bg-emerald-500/5 px-4 py-1 w-fit rounded-full text-xs">
            <Rocket size={14} /> RAPID_ADAPTABILITY_PROTOCOL_ACTIVE
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter leading-tight">
            Adaptive <span className="text-emerald-500">Software Engineer</span> <br/>
            Driving AI Innovation.
          </h1>
          <p className="text-xl text-gray-500 max-w-3xl leading-relaxed">
            Highly adaptive developer at <a href="https://www.icumed.com/" target="_blank" className="text-emerald-400 hover:underline">ICU Medical</a> (Power & Battery Team). 
            I bridge the gap between low-level C++ reliability and high-level AI automation.
          </p>
        </header>

        {/* --- CAREER LOG (STORY-DRIVEN) --- */}
        <section id="experience" className="mb-32 scroll-mt-32">
          <h2 className="text-2xl font-bold text-white mb-10 flex items-center gap-2 underline decoration-emerald-500 underline-offset-8">
            <ChevronRight className="text-emerald-500" /> MISSION_HISTORY
          </h2>
          <div className="space-y-16">
            
            {/* SWE I */}
            <div className="relative pl-8 border-l-2 border-emerald-500 group">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981]" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h4 className="text-white font-bold text-2xl">Software Engineer I</h4>
                <span className="text-emerald-500 text-sm font-bold tracking-widest">JUNE 2025 - PRESENT [cite: 11]</span>
              </div>
              <div className="text-emerald-400/80 text-xs font-bold mb-4">POWER & BATTERY TEAM @ ICU MEDICAL</div>
              <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-lg mb-4 text-sm leading-relaxed">
                <span className="text-emerald-500 font-bold">Innovation:</span> Architected a software-based mitigation for critical 8-pin battery configuration failures[cite: 12]. 
                Implemented a validation design in just <span className="text-white underline">2 weeks</span> that prevents abrupt shutdowns by distinguishing true hardware faults from signal noise[cite: 13].
              </div>
            </div>

            {/* GET */}
            <div className="relative pl-8 border-l-2 border-white/10 group">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h4 className="text-white font-bold text-2xl">Graduate Engineer Trainee</h4>
                <span className="text-gray-500 text-sm italic underline decoration-blue-500/50">Rapid Conversion due to Performance</span>
              </div>
              <div className="text-blue-400/80 text-xs font-bold mb-4 uppercase tracking-tighter">JUNE 2024 - JUNE 2025 [cite: 17]</div>
              <ul className="text-gray-400 space-y-3 text-sm list-disc list-inside">
                <li>Successfully mastered C++ as a primary Python developer to resolve 25+ critical SCRs[cite: 20].</li>
                <li>Redesigned UI consistency across 30+ screens for Medfusion 5K devices[cite: 18].</li>
              </ul>
            </div>

            {/* INTERN */}
            <div className="relative pl-8 border-l-2 border-white/10 group">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gray-700" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h4 className="text-white font-bold text-xl">Embedded Teams Intern</h4>
                <span className="text-gray-500 text-sm font-bold">EARLY CONVERSION (4 MONTHS)</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">Validated 3,000+ automation scripts and cut manual testing time by 40%[cite: 24, 26]. Outstanding performance led to full-time conversion 2 months ahead of schedule.</p>
            </div>
          </div>
        </section>

        {/* --- EXPANDED SKILLS (GRID) --- */}
        <section id="skills" className="mb-32 scroll-mt-32">
          <h2 className="text-2xl font-bold text-white mb-10 flex items-center gap-2">
            <ChevronRight className="text-emerald-500" /> TECH_MASTERY_SPLIT
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-emerald-500/50 transition-colors">
              <Code2 className="text-emerald-500 mb-4" />
              <h3 className="text-white font-bold mb-3">Languages</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Python (Primary) [cite: 44], C++ (Adaptive Mastery)[cite: 44], MySQL, MongoDB, JavaScript.</p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/50 transition-colors">
              <Brain className="text-blue-500 mb-4" />
              <h3 className="text-white font-bold mb-3">AI & ML</h3>
              <p className="text-xs text-gray-500 leading-relaxed">LangChain [cite: 44], LLM Models, RAG Architectures, TensorFlow, PyTorch[cite: 44].</p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-yellow-500/50 transition-colors">
              <Zap className="text-yellow-500 mb-4" />
              <h3 className="text-white font-bold mb-3">Backend</h3>
              <p className="text-xs text-gray-500 leading-relaxed">FastAPI [cite: 44], Flask [cite: 29], Pytest (5/5 Performance) [cite: 44], LanceDB[cite: 44].</p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/50 transition-colors">
              <Cpu className="text-purple-500 mb-4" />
              <h3 className="text-white font-bold mb-3">Tools</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Jenkins [cite: 44], Git, Docker, Automation (Bash/Python)[cite: 24].</p>
            </div>
          </div>
        </section>

        {/* --- PERFORMANCE STRIP --- */}
        <section className="mb-24 grid grid-cols-1 md:grid-cols-4 gap-4">
            <a href="https://monkeytype.com/account" target="_blank" className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg flex items-center gap-3 hover:bg-emerald-500/10 transition-all">
              <Keyboard className="text-emerald-500" size={20}/>
              <span className="text-xs font-bold text-white uppercase">114 WPM Speed</span>
            </a>
            <a href="https://leetcode.com/u/AkhilPadmanaban123/" target="_blank" className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg flex items-center gap-3 hover:bg-yellow-500/10 transition-all">
              <Activity className="text-yellow-500" size={20}/>
              <span className="text-xs font-bold text-white uppercase">Problem Solver</span>
            </a>
            <a href="https://medium.com/@codeitup1234" target="_blank" className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg flex items-center gap-3 hover:bg-blue-500/10 transition-all">
              <BookOpen className="text-blue-500" size={20}/>
              <span className="text-xs font-bold text-white uppercase">Tech Articles</span>
            </a>
            <a href="https://www.youtube.com/@codewasepic9114" target="_blank" className="p-4 bg-red-500/5 border border-red-500/20 rounded-lg flex items-center gap-3 hover:bg-red-500/10 transition-all">
              <Youtube className="text-red-500" size={20}/>
              <span className="text-xs font-bold text-white uppercase">Code WasEpic</span>
            </a>
        </section>

        {/* --- PROJECTS --- */}
        <section id="projects" className="mb-32 scroll-mt-32">
          <h2 className="text-2xl font-bold text-white mb-10 flex items-center gap-2">
            <ChevronRight className="text-emerald-500" /> INNOVATION_LAB
          </h2>
          <div className="grid grid-cols-1 gap-8">
            <div className="group border border-white/10 rounded-2xl p-8 hover:bg-white/[0.02] transition-all relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                 <Brain size={100} className="text-emerald-500" />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">P&B Sentinel Agent [cite: 28]</h3>
               <p className="text-gray-400 mb-6 text-sm max-w-2xl leading-relaxed">
                 A sophisticated AI suite mapping 300k+ lines of infusion pump logs to semantic root causes using Qwen LLM and LanceDB[cite: 32]. 
                 Compressed log variety by 95% to identify firmware failures instantly[cite: 33].
               </p>
               <div className="flex gap-2">
                 <span className="text-[10px] border border-emerald-500/30 text-emerald-500 px-2 py-1 rounded">RAG PIPELINE [cite: 32]</span>
                 <span className="text-[10px] border border-emerald-500/30 text-emerald-500 px-2 py-1 rounded">FLASK [cite: 29]</span>
               </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}