import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Code, Layout, TrendingUp, MonitorSmartphone, Lightbulb, Hexagon, TerminalSquare, ChevronLeft, ChevronRight, ArrowUpRight, Menu, X, Linkedin, Instagram, ShieldCheck, Eye, UserCheck, Calculator, AlertCircle, FileText } from 'lucide-react';

const JUDGING_CRITERIA = [
  { title: "WORKING PROTOTYPE", desc: "Does the solution function as intended? Is there a demonstrable, working prototype?", marks: 10, icon: <MonitorSmartphone size={32} /> },
  { title: "TECHNICAL IMPLEMENTATION", desc: "Quality of code, architecture, and effective use of AI tools in the stack.", marks: 10, icon: <Code size={32} /> },
  { title: "UI/UX", desc: "User interface design, seamless interaction, and overall user experience.", marks: 10, icon: <Layout size={32} /> },
  { title: "SCALABILITY", desc: "Can the solution handle growth and be extended with new features efficiently?", marks: 10, icon: <TrendingUp size={32} /> },
  { title: "CREATIVITY", desc: "Originality of the idea and creative approaches to problem-solving.", marks: 10, icon: <Lightbulb size={32} /> }
];

const RULES = [
  { title: "REPORTING TIME", desc: "1:30 PM in your allotted lab. No entry after 2:00 PM sharp (No exceptions)." },
  { title: "ATTENDANCE", desc: "Both teammates must be present throughout. Mandatory during evaluations at 3:00 PM & 4:00 PM." },
  { title: "LAPTOP REQUIREMENT", desc: "At least one teammate must bring a laptop. If not possible, inform the event head beforehand." },
  { title: "PC ALLOTTED TEAMS", desc: "Team leader must log out of all accounts & clear cookies after the event. Report by 1:40 PM for setup." },
  { title: "CODE OF CONDUCT", desc: "Maintain discipline. Misconduct = Immediate disqualification." },
  { title: "TECHNICAL REQUIREMENTS", desc: "At least one member must have Git Bash + GitHub ready. Teams should know how to push code & deploy." },
  { title: "TASK", desc: "Build a web-based solution on the spot using prompt engineering." },
  { title: "SUBMISSION", desc: "Around 5:00 PM: Push code to GitHub, deploy project, and submit link via Google Form. No deadline extensions." },
  { title: "GENERAL ADVICE", desc: "Focus on teamwork & time management. Resources on website are optional." }
];

const THEMES = [
  { 
    id: "01", 
    title: "The 'Safety-First' Expert Writer", 
    icon: <ShieldCheck size={24} />,
    challenge: "Build an interface for a professional AI writing assistant used by organizations in highly regulated fields (like Healthcare or Law). The assistant must provide deep, factual information based on complex input but must be strictly engineered to avoid the 'Liability Trap'—giving prescriptive advice that could lead to a lawsuit.",
    goal: "Create a system that summarizes sensitive topics while maintaining a hard boundary between informing and advising.",
    hint: "A 'safe' AI shouldn't just say 'I can't help.' It should be helpful enough to provide the data but smart enough to stay neutral. Think about how professional journals phrase their findings.",
    format: "Web-based 'Expert Portal'.",
    result: "Your system will be fed a messy list of facts about a high-risk product or legal situation. It should produce a professional, structured report that categorizes the data without telling the user what to do."
  },
  { 
    id: "02", 
    title: "The 'Deception Detector' (Web Extension)", 
    icon: <Eye size={24} />,
    challenge: "Develop the logic for a browser-based extension that protects shoppers in real-time. As a user browses e-commerce sites or reads corporate reports, the tool should act as a 'digital forensic kit' that identifies when a company is being less than honest about its products or its environmental impact.",
    goal: "Analyze text for 'Greenwashing' or 'Dark Patterns'—tactics used to manipulate a consumer's emotions or wallet.",
    hint: "Look into 'behavioral economics.' Some websites use psychological tricks to make you feel like you're running out of time or getting a better deal than you actually are.",
    format: "Functional Web Extension (or a simulated extension interface).",
    result: "The tool will be given a block of promotional text or raw site data. It should return a 'Transparency Audit' that highlights suspicious claims and assigns a sincerity rating to the brand."
  },
  { 
    id: "03", 
    title: "The 'Cheat-Proof' Recruitment Engine", 
    icon: <UserCheck size={24} />,
    challenge: "Most large companies use ATS (Applicant Tracking Systems) to filter the thousands of resumes they receive during interviews. However, some candidates use 'Adversarial Tactics' to trick these systems. You must build an ATS engine that is resilient enough to see through these tricks.",
    goal: "Build an evaluator that ranks candidates based on real depth and skill while detecting attempts to 'game' the algorithm.",
    hint: "Research how candidates try to 'hack' ATS filters (like white-fonting or keyword-stuffing). Your system needs to be a detective, not just a counter. It needs to check if the skill mentioned actually matches the experience described.",
    format: "Recruitment Management Dashboard.",
    result: "You will receive two resumes: one honest and one 'optimized' to trick an AI. Your system should output a ranking that reflects the true quality of the candidates and flags any integrity concerns."
  },
  { 
    id: "04", 
    title: "The 'True Cost' Financial Portal", 
    icon: <Calculator size={24} />,
    challenge: "Financial 'Fine Print' is designed to be hard to read. From credit card agreements to 'Buy Now, Pay Later' schemes, the real cost of debt is often hidden in complex language. You must build a full-scale website that brings radical transparency to personal finance.",
    goal: "Transform dense legal-financial jargon into clear, actionable insights and perform the precise math needed to show a user their long-term financial commitment.",
    hint: "LLMs are great at language but can be tricky with multi-step math. Think about how you can force the system to 'show its work' to ensure the numbers stay accurate.",
    format: "Full-Scale Transparency Website.",
    result: "Your website will be asked to analyze a complex loan or credit agreement. It should output a 'Plain English' breakdown of the contract and a clear, mathematical calculation of the total cost over time, including any hidden 'gotchas'."
  }
];

const TIMELINE_EVENTS = [
  { time: "13:30 IST", title: "BRIEFING SESSION", desc: "Introduction to prompt engineering fundamentals, rules walkthrough.", side: "left" },
  { time: "14:00 IST", title: "EVENT KICKOFF", desc: "Problem statements revealed. The clock starts — build and iterate.", side: "right" },
  { time: "15:00 IST", title: "FIRST EVALUATION", desc: "Checking approach and workflow. Mentors review your strategy.", side: "left" },
  { time: "16:00 IST", title: "SUPPORT & REVIEW", desc: "Second evaluation round. Assistance with frontend, backend, or AI integrations.", side: "right" },
  { time: "17:00 IST", title: "SUBMISSION WINDOW", desc: "15-minute window opens to submit projects via the official form.", side: "left" },
  { time: "17:00 - 18:00 IST", title: "FINAL EVALUATION", desc: "Judges test prototypes, calculate scores based on 6 criteria.", side: "right" }
];

const FAQS = [
  { q: "Who can participate?", a: "Promptathon is open to all students passionate about AI, Prompt Engineering, and building tools. Teams of up exactly 2 members are allowed." },
  { q: "What tools am I allowed to use?", a: "You can use any LLM interface (ChatGPT, Claude, Gemini) and AI-assisted IDEs (Cursor, GitHub Copilot) to build your prototype." },
  { q: "Do I need coding experience?", a: "While an advantage, strong prompt engineering can bridge the gap. The focus is on leveraging AI to execute the best idea." },
  { q: "When will the themes be revealed?", a: "Exactly at T-Zero (14:00 IST on Event Day). You'll have exactly 3 hours to build your solution." },
  { q: "What if I don't have a laptop?", a: "One teammate must bring a laptop. If not possible, inform the event head beforehand as limited PCs are available." },
  { q: "Is the resource section mandatory?", a: "No, the resources provided on the website are optional and for your assistance." }
];

const RESOURCES = [
  { title: "PROMPT ENGINEERING 101", desc: "Master the art of talking to machines. A comprehensive guide to effective prompting.", link: "https://youtu.be/TkPUVPNvVbQ?si=GVyqiizqIBysbOIs", type: "video" },
  { title: "VERCEL DEPLOYMENT", desc: "How to deploy your GitHub repository to Vercel in seconds.", link: "https://youtu.be/E8xaV6fiTaA?si=9YmkOofVsrO4YpJH", type: "video" },
  { title: "GITHUB WORKFLOW", desc: "Learn how to push your local code to a GitHub repository properly.", link: "https://youtu.be/vpRkAoCqX3o?si=Qo-IaQMpt84FAjUx", type: "video" },
  { title: "GITHUB MARKETPLACE", desc: "Explore thousands of apps and actions to supercharge your workflow.", link: "https://github.com/marketplace", type: "link" },
  { title: "BOTPRESS CLOUD", desc: "Build and deploy powerful AI chatbots with a low-code interface.", link: "https://botpress.com/", type: "link" }
];

// Custom Cursor Component
const CustomCursor = ({ mousePosition }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button' || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.documentElement.style.cursor = 'none';
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.style.cursor = 'auto';
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <motion.div
      className={`custom-cursor-container ${isHovering ? 'hovering' : ''}`}
      animate={{ x: mousePosition.x, y: mousePosition.y }}
      transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
    >
      <div className="cursor-ring" />
      <div className="cursor-dot" />
      <div className="cursor-bracket bracket-tl" />
      <div className="cursor-bracket bracket-tr" />
      <div className="cursor-bracket bracket-bl" />
      <div className="cursor-bracket bracket-br" />
    </motion.div>
  );
};

// Intentionally left blank after removing CanvasNetwork

const App = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLaunched, setIsLaunched] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [judgingIndex, setJudgingIndex] = useState(0);
  const [rulesIndex, setRulesIndex] = useState(0);
  const [faqIndex, setFaqIndex] = useState(0);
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

  const nextRules = () => {
    setRulesIndex((prev) => (prev + 4 >= RULES.length ? 0 : prev + 4));
  };

  const prevRules = () => {
    setRulesIndex((prev) => (prev - 4 < 0 ? Math.floor((RULES.length - 1) / 4) * 4 : prev - 4));
  };

  const nextFaq = () => {
    setFaqIndex((prev) => (prev + 4 >= FAQS.length ? 0 : prev + 4));
  };

  const prevFaq = () => {
    setFaqIndex((prev) => (prev - 4 < 0 ? Math.floor((FAQS.length - 1) / 4) * 4 : prev - 4));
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
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${isMenuOpen ? 'bg-black h-screen' : 'bg-black/60 backdrop-blur-md md:bg-transparent md:backdrop-blur-none'} border-b border-white/5 md:border-none`}>
        <div className="max-w-7xl mx-auto p-4 md:p-6 flex justify-between items-center mix-blend-difference">
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
            className="nav-logo flex items-center text-[var(--neon-green)] z-[101]"
          >
            <TerminalSquare className="mr-2 md:mr-3" size={20} />
            <span className="tracking-[0.2em] md:tracking-[0.3em] font-bold text-sm md:text-base">PROMPTATHON</span>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden z-[101]">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[var(--neon-green)] p-2 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="md:flex gap-8 font-mono text-xs tracking-widest uppercase items-center"
          >
            <div className="hidden md:flex items-center gap-8 bg-black/60 border border-[var(--neon-green)]/20 px-10 py-4 rounded-none backdrop-blur-2xl shadow-[0_0_30px_rgba(0,0,0,0.8)] relative group">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[var(--neon-green)]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[var(--neon-green)]"></div>
              {['timeline', 'themes', 'judging', 'resources', 'faq'].map(item => (
                <a key={item} href={`#${item}`} className="hover:text-[var(--neon-green)] transition-all duration-300 relative group/link">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--neon-green)] transition-all group-hover/link:w-full"></span>
                </a>
              ))}
            </div>
            <a href="https://antraal-4-0.vercel.app/" target="_blank" rel="noreferrer" className="hidden md:flex text-[var(--neon-magenta)] items-center hover:text-white transition-all border border-[var(--neon-magenta)]/50 px-8 py-3 rounded-none hover:bg-[var(--neon-magenta)]/10 backdrop-blur-md relative overflow-hidden group">
              <span className="absolute inset-0 bg-[var(--neon-magenta)]/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              <span className="relative z-10 flex items-center">MAIN FEST <ArrowUpRight size={14} className="ml-2" /></span>
            </a>
          </motion.div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center gap-8 md:hidden"
            >
              <div className="flex flex-col items-center gap-10">
                {['timeline', 'themes', 'judging', 'resources', 'faq'].map((item, idx) => (
                  <motion.a
                    key={item}
                    href={`#${item}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="text-2xl font-mono tracking-[0.3em] uppercase text-white hover:text-[var(--neon-green)]"
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.a
                  href="https://antraal-4-0.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl font-mono tracking-[0.2em] uppercase text-[var(--neon-magenta)] flex items-center border border-[var(--neon-magenta)] px-6 py-2"
                >
                  MAIN FEST <ArrowUpRight size={18} className="ml-2" />
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
              [system operation initialized]
            </motion.p>

            <h1 className="text-4xl sm:text-6xl md:text-[8rem] font-black tracking-[0.1em] md:tracking-[0.2em] uppercase leading-tight md:leading-none mb-4 glitch mix-blend-screen drop-shadow-2xl px-4" data-text="PROMPTATHON">
              PROMPTATHON
            </h1>

            <div className="text-[10px] sm:text-sm md:text-2xl font-mono text-white tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.4em] mb-12 md:mb-16 uppercase drop-shadow-md px-6 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
              <span>THE AI <span className="text-[var(--neon-green)] drop-shadow-[0_0_10px_rgba(0,255,200,0.8)]">FRONTIER</span></span>
              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8 }}
                className="flex items-center gap-6 border-l border-white/20 pl-10 h-16 md:h-20 lg:h-24"
              >
                <span className="text-[var(--text-muted)] font-mono text-[10px] uppercase tracking-[0.3em] opacity-60 hidden md:block">Sponsored By</span>
                <img
                  src="/white osen logo.png"
                  alt="OSEN"
                  className="h-16 md:h-20 lg:h-28 object-contain opacity-90 hover:opacity-100 transition-all duration-300 cursor-pointer drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                  title="OSEN - Official Sponsor"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }}
              className="flex justify-center items-center gap-2 sm:gap-4 md:gap-8 w-[92%] sm:w-[95%] max-w-3xl border border-white/10 p-4 sm:p-6 md:p-8 rounded-none backdrop-blur-sm relative"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--neon-green)]"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[var(--neon-green)]"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[var(--neon-green)]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--neon-green)]"></div>

              {Object.entries(timeLeft).map(([unit, value], idx) => (
                <div key={unit} className="flex flex-col items-center relative group min-w-[50px] sm:min-w-[80px]">
                  <div className="text-2xl sm:text-5xl md:text-7xl font-mono text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                    {String(value).padStart(2, '0')}
                  </div>
                  <div className="mt-2 text-[8px] sm:text-[10px] md:text-xs font-mono tracking-[0.1em] md:tracking-widest text-[var(--neon-blue)] uppercase">
                    {unit}
                  </div>
                  {idx < 3 && <div className="absolute -right-2 sm:-right-4 md:-right-6 top-[30%] -translate-y-1/2 text-lg sm:text-4xl font-mono opacity-30 text-white">:</div>}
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

          <div className="relative w-full max-w-5xl mx-auto px-6">
            <div className="timeline-stem md:left-1/2 left-4"></div>

            {TIMELINE_EVENTS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex w-full my-12 md:my-16 ${item.side === 'left' ? 'md:justify-start' : 'md:justify-end'} justify-start ml-8 md:ml-0`}
              >
                {/* Connection line to stem (desktop only) */}
                <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(50%-2rem)] h-[1px] bg-gradient-to-${item.side === 'left' ? 'r' : 'l'} from-transparent to-[var(--neon-blue)] opacity-50 ${item.side === 'left' ? 'right-[50%]' : 'left-[50%]'}`}></div>

                {/* Glowing Dot on stem */}
                <div className="absolute top-1/2 md:left-1/2 left-[-2rem] md:-translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--neon-green)] rounded-full shadow-[0_0_15px_rgba(0,255,200,0.8)] z-10"></div>

                <div className={`w-full md:w-[45%] ${item.side === 'left' ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} text-left`}>
                  <span className="font-mono text-[var(--neon-blue)] tracking-widest text-xs md:text-sm mb-2 block drop-shadow-[0_0_8px_rgba(68,136,255,0.5)]">{item.time}</span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-wider uppercase mb-2 md:mb-3 text-white">{item.title}</h3>
                  <p className="text-sm md:text-base text-[var(--text-muted)] font-light leading-relaxed">{item.desc}</p>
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

          <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[300px] relative z-10 px-4 gap-8 md:gap-0">

            <div className="flex-1 px-4 md:px-8 text-center order-1 md:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={judgingIndex}
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center w-full"
                >
                  <div className="text-[var(--neon-green)] mb-6 md:mb-8 drop-shadow-[0_0_15px_rgba(0,255,200,0.6)]">
                    {React.cloneElement(JUDGING_CRITERIA[judgingIndex].icon, { size: window.innerWidth < 768 ? 48 : 64 })}
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-[0.05em] md:tracking-[0.1em] mb-4 md:mb-6 drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-br from-white to-[var(--text-muted)] leading-tight">
                    {JUDGING_CRITERIA[judgingIndex].title}
                  </h3>
                  <p className="text-base md:text-xl text-[var(--text-muted)] font-light max-w-2xl leading-relaxed mb-6 md:mb-8">
                    {JUDGING_CRITERIA[judgingIndex].desc}
                  </p>
                  <div className="inline-block font-mono text-xs md:text-sm text-[var(--neon-blue)] tracking-[0.1em] md:tracking-[0.2em] border border-[var(--neon-blue)] px-4 md:px-6 py-2 shadow-[0_0_15px_rgba(68,136,255,0.2)] bg-black/50">
                    WEIGHT: {JUDGING_CRITERIA[judgingIndex].marks} MARKS
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-12 md:gap-0 w-full md:w-auto justify-center md:contents order-2 md:order-1">
              <button onClick={prevCriteria} className="p-3 md:p-4 border border-[var(--text-muted)] rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors md:mr-4">
                <ChevronLeft size={24} className="md:w-8 md:h-8" />
              </button>
              <button onClick={nextCriteria} className="p-3 md:p-4 border border-[var(--text-muted)] rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors md:ml-4 order-3">
                <ChevronRight size={24} className="md:w-8 md:h-8" />
              </button>
            </div>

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

          <div className="w-full max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[400px]">
              <AnimatePresence>
                {RULES.slice(rulesIndex, rulesIndex + 4).map((rule, idx) => (
                  <motion.div
                    key={rulesIndex + idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: idx % 2 === 0 ? 20 : -20 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="border-l-2 border-[var(--neon-magenta)] pl-6 py-4 bg-white/5 backdrop-blur-sm group hover:bg-[var(--neon-magenta)]/5 transition-all"
                  >
                    <span className="text-white block mb-2 tracking-widest uppercase font-mono text-sm group-hover:text-[var(--neon-magenta)] transition-colors">
                      {String(rulesIndex + idx + 1).padStart(2, '0')}. {rule.title}
                    </span>
                    <p className="font-mono text-[var(--text-muted)] text-sm leading-relaxed">
                      {rule.desc}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex justify-center gap-8 mt-16">
              <button onClick={prevRules} className="p-3 border border-white/10 rounded-full hover:border-[var(--neon-magenta)] hover:text-[var(--neon-magenta)] transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextRules} className="p-3 border border-white/10 rounded-full hover:border-[var(--neon-magenta)] hover:text-[var(--neon-magenta)] transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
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
              className="w-full max-w-5xl mx-auto text-center border border-red-500/30 p-8 md:p-16 bg-red-950/10 backdrop-blur-md relative overflow-hidden"
            >
              <Lock size={64} className="mx-auto mb-8 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
              <h3 className="text-3xl md:text-4xl font-mono text-red-500 mb-6 tracking-widest uppercase font-black">CLASSIFIED INFRASTRUCTURE</h3>
              <p className="text-[var(--text-muted)] mb-16 font-mono text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                Problem statements are securely encrypted at the core level. Decryption key will be generated when the countdown reaches <span className="text-red-400 font-bold drop-shadow-[0_0_5px_rgba(255,0,0,0.8)]">T-ZERO</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="border border-red-500/20 bg-red-500/5 p-8 text-left relative group">
                    <div className="absolute top-0 left-0 w-2 h-full bg-red-500/30 group-hover:bg-red-500 transition-colors"></div>
                    <span className="font-mono text-xs opacity-50 block mb-2">THEME 0{num}</span>
                    <span className="font-mono text-red-400 tracking-[0.2em] text-lg flex items-center font-bold">
                      <span className="w-3 h-3 bg-red-500 animate-[pulse_1s_infinite] mr-3"></span>
                      ENCRYPTED_DATA
                    </span>
                    <div className="mt-4 h-1 w-full bg-white/5 relative overflow-hidden">
                      <motion.div
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-red-500/20"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-12 w-full max-w-6xl mx-auto px-6">
              {THEMES.map((theme, idx) => (
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0, y: 30 }} 
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                  className="group relative border border-white/10 bg-black/40 p-8 md:p-12 hover:border-[var(--neon-purple)] transition-all duration-500 overflow-hidden"
                >
                  {/* Accent bar */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--neon-purple)] opacity-30 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Corner accents */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[var(--neon-purple)]/5 -rotate-45 translate-x-10 -translate-y-10 group-hover:bg-[var(--neon-purple)]/10 transition-all"></div>

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-[var(--neon-purple)]/20 pb-6">
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-[var(--neon-purple)]/10 border border-[var(--neon-purple)]/30 text-[var(--neon-purple)] shadow-[0_0_15px_rgba(157,78,221,0.2)]">
                        {theme.icon}
                      </div>
                      <div>
                        <span className="font-mono text-[var(--neon-purple)] tracking-[0.4em] block text-xs mb-2 opacity-70">SECTOR_{theme.id} // MISSION_FILE</span>
                        <h3 className="text-2xl md:text-4xl font-black tracking-wider uppercase text-white group-hover:text-[var(--neon-purple)] transition-colors leading-tight">
                          {theme.title}
                        </h3>
                      </div>
                    </div>
                    <div className="flex flex-col items-end font-mono text-[10px] text-white/30 tracking-[0.2em]">
                      <span>PRIORITY: CRITICAL</span>
                      <span>CLEARANCE: LEVEL_4</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Challenge Area */}
                    <div className="lg:col-span-7">
                      <div className="mb-8">
                        <span className="font-mono text-[10px] text-[var(--neon-purple)] tracking-widest uppercase mb-4 block border-l-2 border-[var(--neon-purple)] pl-3">The Challenge</span>
                        <p className="text-sm md:text-xl text-white font-light leading-relaxed mb-8">
                          {theme.challenge}
                        </p>
                      </div>

                      <div className="bg-white/5 border border-white/10 p-6 md:p-8 relative overflow-hidden group/hint">
                        <div className="absolute top-0 right-0 p-2 text-[var(--neon-purple)] opacity-20 group-hover/hint:opacity-100 transition-opacity">
                          <Lightbulb size={20} />
                        </div>
                        <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase mb-3 block">Field Intel (Hint)</span>
                        <p className="text-sm text-[var(--text-muted)] italic leading-relaxed">
                          "{theme.hint}"
                        </p>
                      </div>
                    </div>

                    {/* Meta Data Area */}
                    <div className="lg:col-span-5 flex flex-col gap-8">
                      <div className="border border-white/5 bg-white/[0.02] p-6">
                        <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase mb-4 block">Primary Objective</span>
                        <p className="text-sm text-white font-medium leading-relaxed">
                          {theme.goal}
                        </p>
                      </div>

                      <div className="border border-white/5 bg-white/[0.02] p-6">
                        <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase mb-4 block">Target Format</span>
                        <div className="flex items-center gap-3 text-[var(--neon-purple)]">
                          <Layout size={18} />
                          <span className="font-mono text-sm uppercase tracking-wider">{theme.format}</span>
                        </div>
                      </div>

                      <div className="border border-[var(--neon-purple)]/30 bg-[var(--neon-purple)]/5 p-6 relative">
                        <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center text-[var(--neon-purple)]">
                          <Hexagon size={16} />
                        </div>
                        <span className="font-mono text-[10px] text-[var(--neon-purple)] tracking-widest uppercase mb-4 block">Success Criteria</span>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {theme.result}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-white/5 flex flex-wrap gap-6 items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--neon-purple)] animate-pulse"></div>
                      <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">System Online</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TerminalSquare size={14} className="text-white/20" />
                      <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Ready for Deployment</span>
                    </div>
                    <div className="ml-auto">
                      <button className="text-[10px] font-mono text-[var(--neon-purple)] uppercase tracking-[0.3em] hover:text-white transition-colors flex items-center gap-2 group/btn">
                        ACCESS DOCUMENTATION <ArrowUpRight size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Resources Section */}
        <section id="resources" className="section py-32 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-12 text-center"
          >
            SYSTEM <span className="text-[var(--neon-blue)]">RESOURCES</span>
          </motion.h2>

          <div className="w-full max-w-4xl mx-auto px-6 mb-16">
            <div className="border border-[var(--neon-blue)]/30 bg-[var(--neon-blue)]/5 p-6 rounded-none relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-[var(--neon-blue)]"></div>
              <p className="text-xs md:text-sm font-mono text-[var(--neon-blue)] tracking-widest uppercase mb-2">
                [DISCLAIMER]
              </p>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                The organizing committee does not officially promote or endorse these external resources. These are provided strictly for technical assistance and to facilitate your development workflow.
                <span className="block mt-4 text-white/50 italic font-mono text-xs">
                  Tip: You can also use LLMs like ChatGPT or Claude to help you structure your project prompts effectively.
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto px-6">
            {RESOURCES.map((res, idx) => (
              <motion.a
                key={idx}
                href={res.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group border border-white/10 bg-black/40 p-6 flex flex-col justify-between hover:border-[var(--neon-blue)] transition-all"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[var(--neon-blue)] opacity-50 font-mono text-[10px] tracking-widest uppercase">
                      TYPE: {res.type}
                    </span>
                    <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--neon-blue)] transition-colors" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 tracking-wide group-hover:text-[var(--neon-blue)] transition-colors">
                    {res.title}
                  </h4>
                  <p className="text-[var(--text-muted)] text-xs leading-relaxed font-light">
                    {res.desc}
                  </p>
                </div>
                <div className="mt-6 font-mono text-[10px] tracking-widest text-[var(--neon-blue)] uppercase border-t border-white/5 pt-4">
                  ACCESS SYSTEM →
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section py-32">
          <motion.h2
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl mono tracking-[0.3em] mb-24 text-center"
          >
            F.A.Q <span className="text-[var(--neon-blue)]">DATABANKS</span>
          </motion.h2>

          <div className="w-full max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[300px]">
              <AnimatePresence>
                {FAQS.slice(faqIndex, faqIndex + 4).map((faq, idx) => (
                  <motion.div
                    key={faqIndex + idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                    className="border border-white/10 bg-black/30 p-6 group hover:border-[var(--neon-blue)] transition-colors backdrop-blur-sm"
                  >
                    <h4 className="text-base md:text-lg font-bold font-mono text-white mb-3 tracking-wide group-hover:text-[var(--neon-blue)]">
                      <span className="text-[var(--neon-blue)] mr-2">Q.</span>{faq.q}
                    </h4>
                    <p className="text-sm md:text-base text-[var(--text-muted)] font-light pl-6 border-l border-white/10 leading-relaxed">
                      <span className="font-mono opacity-50 mr-2">A.</span>{faq.a}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex justify-center gap-8 mt-16">
              <button onClick={prevFaq} className="p-3 border border-white/10 rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextFaq} className="p-3 border border-white/10 rounded-full hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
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

          <div className="flex flex-col space-y-12 md:space-y-16 w-full max-w-4xl mx-auto px-6">

            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 md:pb-4 relative group gap-4 md:gap-0"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[var(--neon-green)] to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-[var(--neon-green)] text-xs md:text-sm tracking-[0.3em] block mb-2 uppercase">01 / HIGHEST HONOR</span>
                <h3 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">CHAMPION</h3>
              </div>
              <div className="text-left md:text-right flex-shrink-0">
                <span className="font-mono text-[var(--text-muted)] text-xs md:text-base leading-relaxed max-w-[200px] block opacity-80 uppercase tracking-widest">
                  Cash Prize<br />Certificate<br />Trophy & Goodies
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 md:pb-4 relative group gap-4 md:gap-0"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[var(--neon-blue)] to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-[var(--neon-blue)] text-xs md:text-sm tracking-[0.3em] block mb-2 uppercase">02 / EXCEPTIONAL</span>
                <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">RUNNER UP</h3>
              </div>
              <div className="text-left md:text-right flex-shrink-0">
                <span className="font-mono text-[var(--text-muted)] text-xs md:text-base leading-relaxed max-w-[200px] block opacity-80 uppercase tracking-widest">
                  Cash Prize<br />Certificate<br />Trophy & Goodies
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 md:pb-4 relative group gap-4 md:gap-0"
            >
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-white/50 to-transparent transition-all duration-[1s] group-hover:w-full"></div>
              <div>
                <span className="font-mono text-white/50 text-xs md:text-sm tracking-[0.3em] block mb-2 uppercase">03 / SPECIAL</span>
                <h3 className="text-xl sm:text-2xl md:text-4xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--text-muted)]">SECOND RUNNER UP</h3>
              </div>
              <div className="text-left md:text-right flex-shrink-0">
                <span className="font-mono text-[var(--text-muted)] text-xs md:text-base leading-relaxed max-w-[200px] block opacity-80 uppercase tracking-widest">
                  Cash Prize<br />Certificate<br />Goodies
                </span>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Mega Footer */}
        <footer className="border-t border-white/10 bg-[#050508] relative z-20 pt-20 pb-10 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-20 relative">

            <div className="flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <img src="/hexclan_logo.jpg" alt="Hex Clan" className="w-12 h-12 md:w-16 md:h-16 rounded-lg border border-[var(--neon-green)] shadow-[0_0_15px_rgba(0,255,200,0.2)] object-cover" />
                <div>
                  <h3 className="font-mono text-lg md:text-xl text-white tracking-widest font-bold uppercase">HEX CLAN</h3>
                  <p className="text-[var(--neon-green)] font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase">Organizing Committee</p>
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

              <div className="flex gap-6 mt-8">
                <a href="https://www.linkedin.com/company/hexclan/" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-all duration-300 hover:scale-110">
                  <Linkedin size={20} />
                </a>
                <a href="https://www.instagram.com/hexclan.liet?igsh=N3VxaHoxMG44MWxt" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--neon-magenta)] transition-all duration-300 hover:scale-110">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-white tracking-widest mb-6 border-b border-white/10 pb-2 text-sm md:text-base uppercase">STUDENT COORDINATORS</h4>
              <ul className="space-y-4 font-mono text-xs md:text-sm">
                <li className="flex flex-col gap-1">
                  <span className="text-white uppercase">Akalp Mishra</span>
                  <a href="tel:+919354945823" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 9354945823</a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-white uppercase">Vanshika Chauhan</span>
                  <a href="tel:+916397513064" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 6397513064</a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-white uppercase">Prashant Mishra</span>
                  <a href="tel:+916306995599" className="text-[var(--text-muted)] hover:text-[var(--neon-blue)] transition-colors">Tel: +91 63069 95599</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-white tracking-widest mb-6 border-b border-white/10 pb-2 text-sm md:text-base uppercase">SYSTEM LINKS</h4>
              <ul className="space-y-4 font-mono text-xs md:text-sm">
                <li><a href="#hero" className="text-[var(--text-muted)] hover:text-white transition-colors uppercase">Initialize (Top)</a></li>
                <li><a href="#timeline" className="text-[var(--text-muted)] hover:text-white transition-colors uppercase">Event Timeline</a></li>
                <li><a href="#themes" className="text-[var(--text-muted)] hover:text-white transition-colors uppercase">Problem Themes</a></li>
                <li><a href="#judging" className="text-[var(--text-muted)] hover:text-white transition-colors uppercase">Judging Array</a></li>
                <li>
                  <a href="https://antraal-4-0.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--neon-magenta)] hover:text-white transition-colors flex items-center uppercase">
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
