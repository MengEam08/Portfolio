import {
  Code2,
  FolderKanban,
  Home,
  MessageCircle,
  Menu,
  X,
  Sun,
  Moon,
  Briefcase,
  ChevronDown,
  ExternalLink
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import smeLogo from "../../assets/sme-Fav.png";

const hireChannels = [
  {
    label: "Telegram",
    handle: "@MENGX_S",
    href: "https://t.me/MENGX_S",
    accent:
      "bg-sky-500/10 border-sky-500/25 text-sky-600 dark:text-sky-400 group-hover/item:bg-sky-500/20",
    hoverBorder: "hover:border-sky-500/40 hover:bg-sky-500/5",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    )
  },
  {
    label: "Gmail",
    handle: "mengeam55@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=mengeam55@gmail.com&su=Hiring%20%2F%20Project%20Inquiry",
    accent:
      "bg-red-500/10 border-red-500/25 text-red-500 dark:text-red-400 group-hover/item:bg-red-500/20",
    hoverBorder: "hover:border-red-500/40 hover:bg-red-500/5",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.907 1.528-1.148C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    )
  }
];

const MyNavbar = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hireMenuOpen, setHireMenuOpen] = useState(false);
  const hireMenuRef = useRef(null);

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    if (!hireMenuOpen) return;

    const handleClickOutside = (e) => {
      if (hireMenuRef.current && !hireMenuRef.current.contains(e.target)) {
        setHireMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setHireMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hireMenuOpen]);

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    // { path: "/about", label: "About", icon: User },
    { path: "/projects", label: "Projects", icon: FolderKanban },
    { path: "/skills", label: "Skills", icon: Code2 },
    { path: "/contact", label: "Contact", icon: MessageCircle },
  ];

  const getLinkClass = (path) => {
    const base = "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300";
    if (isActive(path)) {
      return `${base} text-violet-700 dark:text-white bg-violet-500/10 dark:bg-violet-600/20 border border-violet-500/30 dark:border-violet-500/40 shadow-sm dark:shadow-[0_0_15px_rgba(124,58,237,0.25)] dark:text-glow`;
    }
    return `${base} text-slate-600 dark:text-slate-300 border border-transparent hover:text-slate-900 hover:bg-black/5 dark:hover:text-white dark:hover:bg-white/5 dark:hover:border-violet-500/20`;
  };

  return (
    <header className="sticky top-3 sm:top-4 z-50 w-full px-4 max-w-7xl mx-auto transition-all duration-300">
      <div className="glass-panel rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent group-hover:from-violet-500 dark:group-hover:from-violet-300 group-hover:to-indigo-500 dark:group-hover:to-indigo-300 transition-colors">
            <img src={smeLogo} alt="SME Logo" className="w-10 h-10" />
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className={getLinkClass(item.path)}>
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Hire Me, Theme and Menu buttons container */}
        <div className="flex items-center gap-2">
          {/* Hire Me Direct Menu */}
          <div className="relative" ref={hireMenuRef}>
            <button
              type="button"
              onClick={() => setHireMenuOpen((prev) => !prev)}
              aria-expanded={hireMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-md shadow-violet-600/20 hover:shadow-violet-500/35 transition-all duration-300 cursor-pointer"
            >
              <Briefcase size={15} />
              <span>Hire Me</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${hireMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {hireMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2.5 w-64 rounded-2xl p-2 border border-slate-200/80 dark:border-white/15 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col gap-1.5"
              >
                <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-slate-200/60 dark:border-white/10">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Direct Contact
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available
                  </span>
                </div>

                {hireChannels.map((channel) => (
                  <a
                    key={channel.label}
                    role="menuitem"
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : "_self"}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={() => setHireMenuOpen(false)}
                    className={`group/item flex items-center justify-between gap-3 p-2.5 rounded-xl border border-transparent transition-all duration-200 ${channel.hoverBorder}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${channel.accent}`}
                      >
                        {channel.icon}
                      </div>
                      <div className="min-w-0 text-left">
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {channel.label}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {channel.handle}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-slate-400 group-hover/item:text-slate-700 dark:group-hover/item:text-slate-200 shrink-0 transition-colors"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-black/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-black/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 glass-panel rounded-2xl p-4 flex flex-col gap-2 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-4 duration-300">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={getLinkClass(item.path)}
              >
                <Icon size={18} />
                <span className="text-base">{item.label}</span>
              </Link>
            );
          })}

          <div className="mt-2 pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-col gap-2">
            <span className="px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Hire Me — Direct Contact
            </span>
            <div className="grid grid-cols-2 gap-2">
              {hireChannels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className={`group/item flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200/70 dark:border-white/10 transition-all duration-200 ${channel.hoverBorder}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${channel.accent}`}
                  >
                    {channel.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {channel.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default MyNavbar;
