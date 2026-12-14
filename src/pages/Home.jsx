import Layout from "../components/layout/Layout";
import myfav from "../assets/myFav.png";
import { Activity, Layers, Code2, Cpu, ShieldCheck } from "lucide-react";
import Dock from "../components/common/Dock";
import BorderGlow from "../components/common/BorderGlow";
import ScrollReveal from "../components/common/ScrollReveal";
import { usePageMeta } from "../hooks/usePageMeta";

const socialLinks = [
 
 
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mengeam-seng-80262b336/",
    style: "bg-[#0A66C2]/10 border-[#0A66C2]/30 text-[#0A66C2] hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/60 hover:shadow-[0_0_16px_rgba(10,102,194,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  {
    label: "GitHub",
    href: "https://github.com/MengEam08",
    style: "bg-slate-500/10 border-slate-500/30 text-slate-700 dark:text-slate-300 hover:bg-slate-500/20 hover:border-slate-500/60 hover:shadow-[0_0_16px_rgba(100,116,139,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    )
  },
  {
    label: "Gmail",
    href: "mailto:mengeam55@gmail.com",
    style: "bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20 hover:border-red-500/60 hover:shadow-[0_0_16px_rgba(239,68,68,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.907 1.528-1.148C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    )
  },
  {
    label: "Download CV",
    href: "#",
    style: "bg-violet-500/10 border-violet-500/30 text-violet-500 hover:bg-violet-500/20 hover:border-violet-500/60 hover:shadow-[0_0_16px_rgba(139,92,246,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14,2 14,8 20,8"/>
        <line x1="12" y1="18" x2="12" y2="12"/>
        <polyline points="9,15 12,18 15,15"/>
      </svg>
    )
  }
];

const whatIDoItems = [
  {
    index: "01",
    tag: "DESIGN",
    title: "UI/UX Design",
    desc: "Crafting intuitive wireframes, interactive prototypes, and user flows for modern web and mobile interfaces.",
    tags: ["Figma", "FigJam", "Wireframes", "Prototypes", "User Flows"],
    icon: Layers,
    glowColor: "270 80 80",
    colors: ["#c084fc", "#f472b6", "#38bdf8"],
    accentBg: "bg-fuchsia-500/10 border-fuchsia-500/25 text-fuchsia-600 dark:text-fuchsia-400",
    ambientGlow: "from-fuchsia-500/15 via-violet-500/5 to-transparent",
    titleHover: "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-300",
    pillHover: "group-hover:border-fuchsia-500/30",
    colSpan: ""
  },
  {
    index: "02",
    tag: "FRONTEND",
    title: "Frontend Development",
    desc: "Building responsive, accessible interfaces and cross-platform apps with modern component architectures.",
    tags: ["React", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"],
    icon: Code2,
    glowColor: "240 80 80",
    colors: ["#818cf8", "#6366f1", "#38bdf8"],
    accentBg: "bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:text-indigo-400",
    ambientGlow: "from-indigo-500/15 via-blue-500/5 to-transparent",
    titleHover: "group-hover:text-indigo-600 dark:group-hover:text-indigo-300",
    pillHover: "group-hover:border-indigo-500/30",
    colSpan: ""
  },
  {
    index: "03",
    tag: "SYSTEMS",
    title: "Application Development",
    desc: "Engineering internal management tools, attendance & tracking systems, and workflow automation.",
    tags: ["Internal Systems", "Attendance", "Tracking Apps", "Automation"],
    icon: Cpu,
    glowColor: "190 80 80",
    colors: ["#38bdf8", "#06b6d4", "#818cf8"],
    accentBg: "bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-sky-400",
    ambientGlow: "from-sky-500/15 via-cyan-500/5 to-transparent",
    titleHover: "group-hover:text-sky-600 dark:group-hover:text-sky-300",
    pillHover: "group-hover:border-sky-500/30",
    colSpan: ""
  },
  {
    index: "04",
    tag: "QUALITY",
    title: "QA & Testing",
    desc: "Validating end-to-end reliability across HRM and operations platforms through structured test workflows.",
    tags: ["Functional QA", "Regression", "UI Testing", "HRM Workflows"],
    icon: ShieldCheck,
    glowColor: "150 80 80",
    colors: ["#34d399", "#10b981", "#38bdf8"],
    accentBg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
    ambientGlow: "from-emerald-500/15 via-teal-500/5 to-transparent",
    titleHover: "group-hover:text-emerald-600 dark:group-hover:text-emerald-300",
    pillHover: "group-hover:border-emerald-500/30",
    colSpan: ""
  },
];

const Home = () => {
  usePageMeta({
    title: "MengEam Seng | Freelance Web Developer & QA Tester in Cambodia",
    description:
      "Hire MengEam Seng, a freelance web developer and QA tester based in Cambodia. Building modern websites, React & React Native apps, UI/UX prototypes, and AI-assisted digital tools.",
    keywords:
      "Freelance Web Developer, Freelancer Cambodia, Web Developer Cambodia, MengEam Seng, React Developer, QA Tester, UI/UX Design"
  });

  return (
    <Layout>
      <div className="flex flex-col gap-16 md:gap-24 relative mt-4">
        {/* HERO SECTION */}
        <section className="flex flex-col lg:flex-row items-center gap-12 pt-4 md:pt-10">
          <div className="flex-1 flex flex-col gap-5 text-left animate-slide-up">
            {/* Eyebrow & Role */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-violet-600 dark:text-violet-400">
                HELLO, I&apos;MENGEAM Seng or Meng
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold">
                <Activity size={12} className="animate-pulse" />
                <span>Web Developer &amp; QA Tester</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.12] text-slate-900 dark:text-white">
              Building Digital Solutions.{" "}
              <span className="block bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 dark:from-violet-400 dark:via-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Ensuring Quality.
              </span>
            </h1>

            {/* Bio */}
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              I&apos;m a web developer based in Cambodia, passionate about
              building websites, developing practical digital tools, and
              ensuring software quality. I leverage AI-assisted development to
              create efficient, reliable, and user-friendly solutions.
            </p>

            {/* Availability Status Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open to work
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Available for projects
              </span>
            </div>

            {/* SOCIAL LINKS DOCK */}
            <div className="mt-2 overflow-visible">
              <Dock
                items={socialLinks.map((social) => ({
                  icon: social.icon,
                  label: social.label,
                  href: social.href,
                  target: social.href.startsWith("mailto") || social.href === "#" ? "_self" : "_blank",
                  className: `border backdrop-blur-sm ${social.style}`
                }))}
                panelHeight={56}
                baseItemSize={44}
                magnification={66}
                distance={140}
              />
            </div>
          </div>

          {/* PERSONAL IMAGE WITH TECH STYLE FRAME */}
          <div className="w-full lg:w-5/12 flex items-center justify-center animate-slide-up delay-200 mt-8 lg:mt-0">
            <div className="relative group w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Outer Glow Backdrop */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-violet-600/20 via-indigo-600/10 to-cyan-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700"></div>

              {/* Glass Card Base */}
              <div className="absolute inset-0 rounded-3xl glass-panel border border-slate-200/60 dark:border-white/10 overflow-hidden shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:border-violet-500/30">
                {/* Tech Grid Background Lines */}
                <div className="absolute inset-0 bg-grid-pattern opacity-20 dark:opacity-40 pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-violet-500/10 via-transparent to-transparent pointer-events-none"></div>
              </div>

              {/* Dotted Inner Tech Frame */}
              <div className="absolute inset-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 pointer-events-none transition-colors duration-500 group-hover:border-violet-500/30"></div>

              {/* Corner Tech Brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-violet-500/40 dark:border-violet-400/40 group-hover:border-violet-500 transition-colors duration-300"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-violet-500/40 dark:border-violet-400/40 group-hover:border-violet-500 transition-colors duration-300"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-violet-500/40 dark:border-violet-400/40 group-hover:border-violet-500 transition-colors duration-300"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-violet-500/40 dark:border-violet-400/40 group-hover:border-violet-500 transition-colors duration-300"></div>

              {/* Lined watermark label */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-slate-200/60 dark:border-white/5 pt-2 font-mono text-[10px] text-slate-400 dark:text-slate-500 z-20 transition-colors duration-300 group-hover:text-violet-500 group-hover:border-violet-500/20">
                <span>MENG // DEV.IT</span>
                <span>SYS_NOMINAL</span>
              </div>

              {/* Portrait Image (pops out of the top of the frame on hover) */}
              <div className="absolute inset-x-0 bottom-0 -top-16 flex items-end justify-center pointer-events-none z-10">
                <img
                  src={myfav}
                  alt="Meng - Full-Stack Developer & IT Systems Engineer"
                  className="w-[800px] h-[400px] object-contain opacity-90 transition-all duration-500 transform group-hover:scale-115 group-hover:-translate-y-6 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SCROLL REVEAL PHILOSOPHY BANNER */}
      

        {/* WHAT I DO & MY SKILLS */}
        <section className="flex flex-col gap-8 animate-slide-up delay-300">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black dark:text-white">
              What I Do
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed max-w-4xl">
              I work across{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                UI/UX design, software development, QA testing, system analysis,
                IT support, and Generative AI
              </strong>
              , with experience building and testing internal business systems
              and application prototypes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatIDoItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <BorderGlow
                  key={idx}
                  borderRadius={16}
                  edgeSensitivity={30}
                  glowRadius={35}
                  glowIntensity={1}
                  colors={item.colors}
                  glowColor={item.glowColor}
                  className={`h-full ${item.colSpan}`}
                >
                  <div className="group relative overflow-hidden glass-panel rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                    {/* Ambient top-right gradient wash on hover */}
                    <div
                      className={`pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${item.ambientGlow} blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    {/* Subtle top hairline accent */}
                    <div
                      className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${item.colors[0]}, ${item.colors[1]}, transparent)`
                      }}
                    />

                    <div className="relative z-10 flex flex-col gap-4">
                      {/* Card Header: Icon Badge + Index Tag */}
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${item.accentBg}`}
                        >
                          <IconComponent size={20} strokeWidth={1.85} />
                        </div>

                        <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 px-2.5 py-1 rounded-full">
                          {item.index} // {item.tag}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <div className="flex flex-col gap-2">
                        <h3 className={`text-xl font-bold tracking-tight text-black dark:text-slate-100 transition-colors duration-300 ${item.titleHover}`}>
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Skill / Tech Chips */}
                    <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/60 dark:border-white/[0.07]">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-900/[0.035] dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 px-2.5 py-1 rounded-md transition-colors duration-300 ${item.pillHover}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </BorderGlow>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Home;
