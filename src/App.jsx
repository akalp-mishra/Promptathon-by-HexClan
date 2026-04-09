import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Code, Layout, TrendingUp, MonitorSmartphone, Lightbulb, Hexagon, TerminalSquare, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

const JUDGING_CRITERIA = [
  { title: "WORKING PROTOTYPE", desc: "Does the solution function as intended? Is there a demonstrable, working prototype?", marks: 5, icon: <MonitorSmartphone size={32} /> },
  { title: "TECHNICAL IMPLEMENTATION", desc: "Quality of code, architecture, and effective use of AI tools in the stack.", marks: 5, icon: <Code size={32} /> },
  { title: "UI/UX", desc: "User interface design, seamless interaction, and overall user experience.", marks: 5, icon: <Layout size={32} /> },
  { title: "SCALABILITY", desc: "Can the solution handle growth and be extended with new features efficiently?", marks: 5, icon: <TrendingUp size={32} /> },
  { title: "BUSINESS MODEL / FEASIBILITY", desc: "Is the solution practical in a real-world scenario? Does it have a viable use case?", marks: 5, icon: <Hexagon size={32} /> },
  { title: "CREATIVITY", desc: "Originality of the idea and creative approaches to problem-solving.", marks: 5, icon: <Lightbulb size={32} /> }
];

const THEMES = [
  { id: "01", title: "ETHICAL BOT", desc: "A chatbot that gives information regarding medicines / law / health / etc but is strictly prohibited to give direct advice that may lead to liability." },
  { id: "02", title: "AI WRITER WITH CONSTRAINTS", desc: "A simple ai writer that must follow a set of constraints like the total number of times a specific word must appear in a specific paragraph." },
  { id: "03", title: "DARK PATTERN", desc: "A web extension that detects e-commerce dark patterns and aware the user if finds multiple red flags." },
  { id: "04", title: "PERSONAL FINANCE", desc: "A web based solution that makes the user feel the weight of the action by buying unnecessarily and must show accurate decimal calculations." }
];

const TIMELINE_EVENTS = [
  { time: "14:00 IST", title: "BRIEFING SESSION", desc: "Introduction to prompt engineering fundamentals, rules walkthrough.", side: "left" },
  { time: "14:00 IST", title: "EVENT KICKOFF", desc: "Problem statements revealed. The clock starts — build and iterate.", side: "right" },
  { time: "15:00 IST", title: "FIRST EVALUATION", desc: "Checking approach and workflow. Mentors review your strategy.", side: "left" },
  { time: "16:00 IST", title: "SUPPORT & REVIEW", desc: "Second evaluation round. Assistance with frontend, backend, or AI integrations.", side: "right" },
  { time: "17:00 IST", title: "SUBMISSION WINDOW", desc: "15-minute window opens to submit projects via the official form.", side: "left" },
  { time: "17:00 - 18:00 IST", title: "FINAL EVALUATION", desc: "Judges test prototypes, calculate scores based on 6 criteria.", side: "right" },
  { time: "18:00 IST", title: "RESULTS & PRIZES", desc: "Winners announced and prizes distributed.", side: "left" }
];

const FAQS = [
  { q: "Who can participate?", a: "Promptathon is open to all students passionate about AI, Prompt Engineering, and building tools. Teams of up exactly 2 members are allowed." },
  { q: "What tools am I allowed to use?", a: "You can use any LLM interface (ChatGPT, Claude, Gemini) and AI-assisted IDEs (Cursor, GitHub Copilot) to build your prototype." },
  { q: "Do I need coding experience?", a: "While an advantage, strong prompt engineering can bridge the gap. The focus is on leveraging AI to execute the best idea." },
  { q: "When will the themes be revealed?", a: "Exactly at T-Zero (14:00 IST on Event Day). You'll have exactly 3 hours to build your solution." }
];

// Custom Cursor Component
const CustomCursor = ({ mousePosition }) => {
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Check if hovering over clickable elements
    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button' || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.documentElement.style.cursor = 'none';
    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  return (
    <>
      <motion.div
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />
      <div
        className={`cursor-dot ${isHovering ? 'hovering' : ''}`}
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />
    </>
  );
};

// Intentionally left blank after removing CanvasNetwork

const App = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLaunched, setIsLaunched] = useState(false);
  const [judgingIndex, setJudgingIndex] = useState(0);
  const [userInteractedJudging, setUserInteractedJudging] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Countdown logic
  useEffect(() => {
    const targetDate = new Date("April 11, 2026 14:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setIsLaunched(true);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Judging criteria auto-slider
  useEffect(() => {
    if (userInteractedJudging) return;
    const interval = setInterval(() => {
      setJudgingIndex((prev) => (prev + 1) % JUDGING_CRITERIA.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [userInteractedJudging]);

  const nextCriteria = () => {
    setUserInteractedJudging(true);
    setJudgingIndex((prev) => (prev + 1) % JUDGING_CRITERIA.length);
  };

  const prevCriteria = () => {
    setUserInteractedJudging(true);
    setJudgingIndex((prev) => (prev - 1 + JUDGING_CRITERIA.length) % JUDGING_CRITERIA.length);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-[var(--neon-green)] selection:text-black">
      <CustomCursor mousePosition={mousePosition} />

      {/* Immersive Background Elements */}
      <div className="bg-cosmic"></div>
      <div className="grid-overlay"></div>

      {/* 3D Spline Viewer (Techy animated abstract object) */}
      <div className="fixed inset-0 z-[-2] opacity-40 mix-blend-screen pointer-events-none">
        <spline-viewer url="https://prod.spline.design/qZ7K1Wf8N5yvJ6aH/scene.splinecode" loading-anim-type="none"></spline-viewer>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference bg-gradient-to-b from-black/80 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          className="nav-logo flex items-center text-[var(--neon-green)]"
        >
          <TerminalSquare className="mr-3" size={24} />
          <span className="tracking-[0.3em] font-bold">PROMPTATHON</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          className="hidden md:flex gap-8 font-mono text-xs tracking-widest uppercase"
        >
          {['timeline', 'themes', 'judging', 'rules', 'faq'].map(item => (
            <a key={item} href={`#${item}`} className="hover:text-[var(--neon-green)] transition-colors relative group">
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[var(--neon-green)] transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a href="https://antraal-4-0.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--neon-magenta)] flex items-center hover:text-white transition-colors">
            MAIN FEST <ArrowUpRight size={14} className="ml-1" />
          </a>
        </motion.div>
      </nav>

      {/* Main Content inside a relative wrapper to sit above Spline */}
      <div className="relative z-10">

        {/* Hero Section */}
        <section id="hero" className="section text-center pt-32 pb-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full max-w-6xl mx-auto flex flex-col items-center relative"
          >
            {/* HUD Bracket Left */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-32 border-l-2 border-t-2 border-b-2 border-[var(--neon-green)] opacity-50 hidden md:block shadow-[0_0_15px_rgba(0,255,200,0.3)]"></div>
            {/* HUD Bracket Right */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-32 border-r-2 border-t-2 border-b-2 border-[var(--neon-green)] opacity-50 hidden md:block shadow-[0_0_15px_rgba(0,255,200,0.3)]"></div>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="hud-text text-sm mb-6 flex items-center gap-2"
            >
              <span className="w-2 h-2 bg-[var(--neon-magenta)] inline-block animate-pulse"></span>
              [ SYSTEM OPERATION INITIALIZED ]
            </motion.p>

            <h1 className="text-6xl md:text-[8rem] font-black tracking-[0.2em] uppercase leading-none mb-4 glitch mix-blend-screen drop-shadow-2xl" data-text="PROMPTATHON">
              PROMPTATHON
            </h1>

            <p className="text-xl md:text-2xl font-mono text-white tracking-[0.4em] mb-16 uppercase drop-shadow-md">
              THE AI <span className="text-[var(--neon-green)] drop-shadow-[0_0_10px_rgba(0,255,200,0.8)]">FRONTIER</span>
            </p>

            <motion.div
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
              className="flex justify-center items-center gap-4 md:gap-8 w-full max-w-3xl border border-white/10 p-8 rounded-none backdrop-blur-sm relative"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--neon-green)]"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[var(--neon-green)]"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[var(--neon-green)]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--neon-green)]"></div>

              {Object.entries(timeLeft).map(([unit, value], idx) => (
                <div key={unit} className="flex flex-col items-center relative group">
                  <div className="text-5xl md:text-7xl font-mono text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                    {String(value).padStart(2, '0')}
                  </div>
                  <div className="absolute -bottom-8 text-xs font-mono tracking-widest text-[var(--neon-blue)] uppercase">
                    {unit}
                  </div>
                  {idx < 3 && <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-h4 font-mono opacity-30 hidden md:block text-white">:</div>}
                </div>
              ))}
            </motion.div>

            <motion.a
              href="https://forms.gle/TiMCKYYY13Fm25Bz6"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
              className="mt-16 relative overflow-hidden group border border-[var(--neon-green)] px-12 py-4 uppercase tracking-[0.3em] font-mono font-bold text-[var(--neon-green)] hover:text-black transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-[var(--neon-green)] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-[-1]"></span>
              REGISTER SUBSYSTEM
            </motion.a>

          </motion.div>
        </section>

        {/* Timeline Section */}
        <section id="timeline" className="section py-32">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-32 text-center"
          >
            EVENT <span className="text-[var(--neon-green)]">TIMELINE</span>
          </motion.h2>

          <div className="relative w-full max-w-5xl mx-auto px-4">
            <div className="timeline-stem"></div>

            {TIMELINE_EVENTS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex w-full my-16 ${item.side === 'left' ? 'justify-start' : 'justify-end'}`}
              >
                {/* Connection line to stem */}
                <div className={`absolute top-1/2 -translate-y-1/2 w-[calc(50%-2rem)] h-[1px] bg-gradient-to-${item.side === 'left' ? 'r' : 'l'} from-transparent to-[var(--neon-blue)] opacity-50 ${item.side === 'left' ? 'right-[50%]' : 'left-[50%]'}`}></div>

                {/* Glowing Dot on stem */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--neon-green)] rounded-full shadow-[0_0_15px_rgba(0,255,200,0.8)] z-10"></div>

                <div className={`w-full md:w-[45%] ${item.side === 'left' ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <span className="font-mono text-[var(--neon-blue)] tracking-widest text-sm mb-2 block drop-shadow-[0_0_8px_rgba(68,136,255,0.5)]">{item.time}</span>
                  <h3 className="text-2xl font-bold tracking-wider uppercase mb-3 text-white">{item.title}</h3>
                  <p className="text-[var(--text-muted)] font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Judging Section */}
        <section id="judging" className="section py-32 bg-black/40 backdrop-blur-sm border-t border-b border-white/5 relative overflow-hidden">
          {/* Subtle radar sweep effect in background */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(0,255,200,0.1)_0deg,transparent_60deg,transparent_360deg)] animate-[spin_4s_linear_infinite] opacity-30 pointer-events-none"></div>

          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-20 text-center relative z-10"
          >
            JUDGING <span className="text-[var(--neon-blue)]">CRITERIA</span>
          </motion.h2>

          <div className="w-full max-w-5xl mx-auto flex items-center justify-between min-h-[300px] relative z-10 px-4">

            <button onClick={prevCriteria} className="p-4 border border-[var(--text-muted)] rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors">
              <ChevronLeft size={32} />
            </button>

            <div className="flex-1 px-8 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={judgingIndex}
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center w-full"
                >
                  <div className="text-[var(--neon-green)] mb-8 drop-shadow-[0_0_15px_rgba(0,255,200,0.6)]">
                    {JUDGING_CRITERIA[judgingIndex].icon}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black uppercase tracking-[0.1em] mb-6 drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-br from-white to-[var(--text-muted)]">
                    {JUDGING_CRITERIA[judgingIndex].title}
                  </h3>
                  <p className="text-xl text-[var(--text-muted)] font-light max-w-2xl leading-relaxed mb-8">
                    {JUDGING_CRITERIA[judgingIndex].desc}
                  </p>
                  <div className="inline-block font-mono text-[var(--neon-blue)] tracking-[0.2em] border border-[var(--neon-blue)] px-6 py-2 shadow-[0_0_15px_rgba(68,136,255,0.2)] bg-black/50">
                    WEIGHT: {JUDGING_CRITERIA[judgingIndex].marks} MARKS
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button onClick={nextCriteria} className="p-4 border border-[var(--text-muted)] rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors">
              <ChevronRight size={32} />
            </button>

          </div>

          <div className="flex gap-4 mt-16 z-10 relative">
            {JUDGING_CRITERIA.map((_, i) => (
              <button
                key={i}
                onClick={() => { setJudgingIndex(i); setUserInteractedJudging(true); }}
                className="group py-4 px-2"
              >
                <div className={`transition-all duration-300 rounded-full ${i === judgingIndex ? 'w-10 h-1 bg-[var(--neon-green)] shadow-[0_0_10px_rgba(0,255,200,0.8)]' : 'w-4 h-1 bg-white/20 group-hover:bg-white/50'}`} />
              </button>
            ))}
          </div>

        </section>

        {/* Rules & Directives */}
        <section id="rules" className="section py-32">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-24 text-center"
          >
            RULES & <span className="text-[var(--neon-magenta)]">DIRECTIVES</span>
          </motion.h2>

          <div className="w-full max-w-4xl mx-auto space-y-8 font-mono text-[var(--text-muted)] text-sm md:text-base leading-loose">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-l-2 border-[var(--neon-magenta)] pl-6">
              <span className="text-white block mb-2 tracking-widest uppercase">01. Team Structure</span>
              Teams must consist of exactly 2 members. Cross-college teams are  not permitted. Only the team leader needs to participate.
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-l-2 border-[var(--neon-magenta)] pl-6">
              <span className="text-white block mb-2 tracking-widest uppercase">02. Allowed Tooling</span>
              Participants are highly encouraged to use LLMs (ChatGPT, Claude, Gemini etc) and AI-assisted editors. However, the final prototype must be cohesive and working.
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-l-2 border-[var(--neon-magenta)] pl-6">
              <span className="text-white block mb-2 tracking-widest uppercase">03. Code of Conduct</span>
              Plagiarism (copying a repository directly without understanding/modifying it for the prompt) is strictly prohibited. AI assistance is allowed, blind copying is not.
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-l-2 border-[var(--neon-magenta)] pl-6">
              <span className="text-white block mb-2 tracking-widest uppercase">04. Submission Protocol</span>
              Projects must be submitted via the official Google Form provided during the 15-minute submission window. Late submissions will face an immediate point penalty.
            </motion.div>
          </div>
        </section>

        {/* Themes Section */}
        <section id="themes" className="section py-32">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-24 text-center"
          >
            PROBLEM <span className="text-[var(--neon-purple)]">THEMES</span>
          </motion.h2>

          {!isLaunched ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
              className="w-full max-w-3xl text-center border border-red-500/30 p-12 bg-red-950/10 backdrop-blur-md relative overflow-hidden"
            >
              <Lock size={48} className="mx-auto mb-6 text-red-500" />
              <h3 className="text-2xl font-mono text-red-500 mb-4 tracking-widest uppercase">CLASSIFIED INFRASTRUCTURE</h3>
              <p className="text-[var(--text-muted)] mb-12 font-mono text-sm leading-relaxed">
                Problem statements are securely encrypted. Decryption key will be generated when the countdown reaches <span className="text-red-400 font-bold drop-shadow-[0_0_5px_rgba(255,0,0,0.8)]">T-ZERO</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="border-l-2 border-red-500/50 pl-4 text-left">
                    <span className="font-mono text-xs opacity-50 block mb-1">THEME 0{num}</span>
                    <span className="font-mono text-red-400 tracking-widest text-sm flex items-center">
                      <span className="w-2 h-2 bg-red-500 animate-pulse mr-2"></span>
                      ENCRYPTED
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl justify-center">
              {THEMES.map((theme, idx) => (
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                  className="group relative border-t border-white/10 pt-6 hover:border-[var(--neon-purple)] transition-colors duration-500"
                >
                  <span className="font-mono text-[var(--neon-purple)] tracking-[0.2em] mb-4 block text-sm">THEME {theme.id}</span>
                  <h3 className="text-2xl font-bold tracking-wider mb-4 uppercase text-white group-hover:text-[var(--neon-purple)] transition-colors">{theme.title}</h3>
                  <p className="text-[var(--text-muted)] font-light leading-relaxed">{theme.desc}</p>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section py-32">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-24 text-center"
          >
            F.A.Q <span className="text-[var(--neon-blue)]">DATABANKS</span>
          </motion.h2>

          <div className="w-full max-w-4xl mx-auto space-y-6">
            {FAQS.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="border border-white/10 bg-black/30 p-6 group hover:border-[var(--neon-blue)] transition-colors"
              >
                <h4 className="text-lg font-bold font-mono text-white mb-3 tracking-wide group-hover:text-[var(--neon-blue)]"><span className="text-[var(--neon-blue)] mr-2">Q.</span>{faq.q}</h4>
                <p className="text-[var(--text-muted)] font-light pl-6 border-l border-white/10 leading-relaxed"><span className="font-mono opacity-50 mr-2">A.</span>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Prizes Section */}
        <section id="prizes" className="section py-32 mb-40 bg-gradient-to-t from-black/80 to-transparent">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-24 text-center"
          >
            REWARD <span className="text-[var(--neon-green)]">PROTOCOL</span>
          </motion.h2>

          <div className="flex flex-col space-y-16 w-full max-w-4xl mx-auto px-4">

            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex justify-between items-end border-b border-white/10 pb-4 relative group"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[var(--neon-green)] to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-[var(--neon-green)] text-sm tracking-[0.3em] block mb-2">01 / HIGHEST HONOR</span>
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">CHAMPION</h3>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="font-mono text-white text-sm md:text-base leading-loose max-w-[200px] block opacity-80 uppercase tracking-wider">
                  Cash Prize<br />Certificate<br />Trophy & Goodies
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex justify-between items-end border-b border-white/10 pb-4 relative group"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[var(--neon-blue)] to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-[var(--neon-blue)] text-sm tracking-[0.3em] block mb-2">02 / EXCEPTIONAL</span>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">RUNNER UP</h3>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="font-mono text-white text-sm md:text-base leading-loose max-w-[200px] block opacity-80 uppercase tracking-wider">
                  Cash Prize<br />Certificate<br />Trophy & Goodies
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex justify-between items-end border-b border-white/10 pb-4 relative group"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-white/50 to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-white/50 text-sm tracking-[0.3em] block mb-2">03 / SPECIAL</span>
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">RECOGNITION</h3>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="font-mono text-white text-sm md:text-base leading-loose max-w-[200px] block opacity-80 uppercase tracking-wider">
                  Special Awards<br />Innovation Grant<br />Honorary Mentions
                </span>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Mega Footer */}
        <footer className="border-t border-white/10 bg-[#050508] relative z-20 pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16 mb-20 relative">

            <div className="flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <img src="/hexclan_logo.jpg" alt="Hex Clan" className="w-16 h-16 rounded-lg border border-[var(--neon-green)] shadow-[0_0_15px_rgba(0,255,200,0.2)] object-cover" />
                <div>
                  <h3 className="font-mono text-xl text-white tracking-widest font-bold">HEX CLAN</h3>
                  <p className="text-[var(--neon-green)] font-mono text-xs tracking-[0.2em] uppercase">Organizing Committee</p>
                </div>
              </div>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed max-w-xs mb-8">
                Pioneering the AI Frontier in Antraal 4.0. We build, compute, and iterate the future.
              </p>
              <a
                href="https://forms.gle/TiMCKYYY13Fm25Bz6"
                target="_blank" rel="noreferrer"
                className="font-mono text-sm tracking-widest border border-white/20 px-6 py-3 hover:border-[var(--neon-green)] hover:text-[var(--neon-green)] transition-colors flex items-center"
              >
                REGISTER SYSTEM <ArrowUpRight size={16} className="ml-2" />
              </a>
            </div>

            <div>
              <h4 className="font-mono text-white tracking-widest mb-6 border-b border-white/10 pb-2">STUDENT COORDINATORS</h4>
              <ul className="space-y-4 font-mono text-sm">
                <li className="flex flex-col gap-1">
                  <span className="text-white">Akalp Mishra</span>
                  <a href="tel:+919354945823" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 9354945823</a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-white">Vanshika Chauhan</span>
                  <a href="tel:+916397513064" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 6397513064</a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-white">Prashant Mishra</span>
                  <a href="tel:+916306995599" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 63069 95599</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-white tracking-widest mb-6 border-b border-white/10 pb-2">SYSTEM LINKS</h4>
              <ul className="space-y-4 font-mono text-sm">
                <li><a href="#hero" className="text-[var(--text-muted)] hover:text-white transition-colors">Initialize (Top)</a></li>
                <li><a href="#timeline" className="text-[var(--text-muted)] hover:text-white transition-colors">Event Timeline</a></li>
                <li><a href="#themes" className="text-[var(--text-muted)] hover:text-white transition-colors">Problem Themes</a></li>
                <li><a href="#judging" className="text-[var(--text-muted)] hover:text-white transition-colors">Judging Array</a></li>
                <li>
                  <a href="https://antraal-4-0.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--neon-magenta)] hover:text-white transition-colors flex items-center">
                    Antraal 4.0 Main Fest <ArrowUpRight size={14} className="ml-1" />
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-[0.3em] text-[var(--text-muted)] font-mono border-t border-white/5 pt-8">
            <span className="mb-4 md:mb-0 text-white/50">PROMPTATHON // 2026 // ALL RIGHTS RESERVED</span>
            <span className="text-[var(--neon-green)] flex items-center">
              <span className="w-2 h-2 bg-[var(--neon-green)] inline-block mr-3 animate-pulse"></span>
              SYS: SECURE
            </span>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default App;
