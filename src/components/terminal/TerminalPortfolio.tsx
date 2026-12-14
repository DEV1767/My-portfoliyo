// src/components/terminal/TerminalPortfolio.tsx
'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  buildVfs,
  resolvePath,
  formatPromptPath,
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  ACHIEVEMENTS,
} from '@/lib/vfs';
import { MatrixRain } from './MatrixRain';

type ThemeKey = 'matrix' | 'cyber' | 'amber' | 'dracula';

interface ThemeConfig {
  label: string;
  primary: string;
  accent: string;
  muted: string;
  border: string;
  bg: string;
  rain: string;
  promptUser: string;
  promptPath: string;
  caret: string;
}

const THEMES: Record<ThemeKey, ThemeConfig> = {
  matrix: {
    label: 'MATRIX',
    primary: 'text-emerald-400',
    accent: 'text-cyan-300',
    muted: 'text-emerald-500/60',
    border: 'border-emerald-500/25',
    bg: 'bg-[#050806]/95',
    rain: '#22c55e',
    promptUser: 'text-emerald-400',
    promptPath: 'text-cyan-300',
    caret: 'caret-emerald-400',
  },
  cyber: {
    label: 'CYBER',
    primary: 'text-violet-400',
    accent: 'text-rose-400',
    muted: 'text-slate-400',
    border: 'border-violet-500/30',
    bg: 'bg-[#08080e]/95',
    rain: '#a855f7',
    promptUser: 'text-violet-400',
    promptPath: 'text-rose-400',
    caret: 'caret-violet-400',
  },
  amber: {
    label: 'AMBER',
    primary: 'text-yellow-400',
    accent: 'text-amber-200',
    muted: 'text-yellow-400/65',
    border: 'border-yellow-400/30',
    bg: 'bg-[#0b0902]/95',
    rain: '#facc15',
    promptUser: 'text-yellow-400',
    promptPath: 'text-amber-200',
    caret: 'caret-yellow-400',
  },
  dracula: {
    label: 'DRACULA',
    primary: 'text-pink-400',
    accent: 'text-purple-300',
    muted: 'text-slate-400',
    border: 'border-pink-500/25',
    bg: 'bg-[#0b0a12]/95',
    rain: '#ec4899',
    promptUser: 'text-pink-400',
    promptPath: 'text-cyan-300',
    caret: 'caret-pink-400',
  },
};

const ALL_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'ls',
  'cd',
  'pwd',
  'cat',
  'projects',
  'skills',
  'experience',
  'education',
  'achievements',
  'contact',
  'resume',
  'open',
  'theme',
  'matrix',
  'history',
  'uname',
  'date',
  'echo',
  'ping',
  'clear',
  'sudo',
];

const QUICK_COMMANDS = [
  'help',
  'neofetch',
  'ls',
  'projects',
  'skills',
  'experience',
  'achievements',
  'contact',
  'resume',
  'matrix',
];

interface HistoryEntry {
  id: number;
  command?: string;
  cwdSnapshot?: string;
  output: React.ReactNode;
}

const ASCII_BANNER = [
  '  ____  _   _ _____     ___    __  __        ___  ____  ',
  ' / ___|| | | |_ _\\ \\   / / \\  |  \\/  |      / _ \\/ ___| ',
  ' \\___ \\| |_| || | \\ \\ / / _ \\ | |\\/| |_____| | | \\___ \\ ',
  '  ___) |  _  || |  \\ V / ___ \\| |  | |_____| |_| |___) |',
  ' |____/|_| |_|___|  \\_/_/   \\_\\_|  |_|      \\___/|____/ ',
];

const BOOT_LOGS = [
  '[  OK  ] Initializing SHIVAM-OS Kernel v4.2.0-agentic (x86_64)',
  '[  OK  ] Mounting Virtual File System at /home/shivam',
  '[  OK  ] Starting LangGraph & LangChain Runtime... [READY]',
  '[  OK  ] Connecting Qdrant Vector Store + BM25 Hybrid Index... [READY]',
  '[  OK  ] Loading FastAPI / Node.js / Redis Telemetry... [READY]',
  '[  OK  ] All systems nominal. Welcome, Visitor.',
];

export function TerminalPortfolio() {
  const vfs = useMemo(() => buildVfs(), []);
  const [cwd, setCwd] = useState<string[]>([]);
  const [themeKey, setThemeKey] = useState<ThemeKey>('amber');
  const [matrixActive, setMatrixActive] = useState<boolean>(false);
  const [bootDone, setBootDone] = useState<boolean>(false);
  const [bootStep, setBootStep] = useState<number>(0);

  const [input, setInput] = useState<string>('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  const nextId = useRef<number>(1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const theme = THEMES[themeKey];

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (bootDone) return;
    if (bootStep < BOOT_LOGS.length) {
      const t = setTimeout(() => setBootStep((s) => s + 1), 95);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setBootDone(true);
      }, 150);
      return () => clearTimeout(t);
    }
  }, [bootStep, bootDone]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries, bootDone, bootStep]);

  const renderSectionByKey = useCallback(
    (key: string): React.ReactNode => {
      if (key === 'about') {
        return (
          <div className="space-y-2 py-1">
            <div className={`font-bold ${theme.accent}`}>
              # {PROFILE.name} — {PROFILE.role}
            </div>
            <p className="text-slate-200 leading-relaxed max-w-3xl">{PROFILE.resumeSummary}</p>
            <div className="border-l-2 border-white/20 pl-3 italic text-slate-400">
              &ldquo;{PROFILE.quote}&rdquo;
            </div>
            <div className="text-xs text-slate-400 pt-1">
              Location: <span className="text-slate-200">{PROFILE.location}</span> | ID:{' '}
              <span className="text-slate-200">{PROFILE.idNumber}</span>
            </div>
          </div>
        );
      }

      if (key === 'resume') {
        return (
          <div className="space-y-1.5 py-1">
            <div className={theme.primary}>Opening resume PDF: {PROFILE.resumePath}</div>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-block underline ${theme.accent} hover:opacity-80`}
            >
              [Click here if resume did not open automatically ↗]
            </a>
          </div>
        );
      }

      if (key.startsWith('project:')) {
        const pid = key.split(':')[1];
        const p = PROJECTS.find((item) => item.id === pid);
        if (!p) return <span className="text-red-400">Project not found.</span>;
        return (
          <div className="border border-white/10 rounded-lg p-3 bg-white/[0.02] space-y-2 my-1 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`font-bold ${theme.accent}`}>
                [{p.index}] {p.title}
              </span>
              <span className="text-xs text-slate-400">{p.date}</span>
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400">{p.kicker}</div>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">{p.description}</p>
            <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
              {p.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[11px] rounded bg-white/5 border border-white/10 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-1 text-xs">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${theme.primary} hover:opacity-80`}
                >
                  GitHub ↗
                </a>
              )}
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${theme.accent} hover:opacity-80`}
                >
                  Live Deployment ↗
                </a>
              )}
            </div>
          </div>
        );
      }

      if (key.startsWith('skills:')) {
        const family = key.split(':')[1];
        const filtered = SKILL_GROUPS.filter((s) => s.family === family);
        return (
          <div className="py-1 space-y-1.5">
            <div className={`font-bold ${theme.accent}`}>// {family}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-w-4xl">
              {filtered.map((s) => (
                <div
                  key={s.num}
                  className="border border-white/10 rounded px-2.5 py-1.5 bg-white/[0.02] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 truncate">
                    <span className={`font-bold ${theme.primary}`}>[{s.symbol}]</span>{' '}
                    <span className="text-slate-200">{s.name}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 truncate shrink-0">
                    {s.projects[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (key === 'experience') {
        return (
          <div className="space-y-3 py-1 max-w-4xl">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="border border-white/10 rounded-lg p-3 bg-white/[0.02] space-y-2"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <span className={`font-bold ${theme.accent}`}>
                    {exp.role} @ {exp.company}
                  </span>
                  <span className="text-xs text-slate-400">
                    {exp.period} | {exp.location}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.stack.map((st) => (
                    <span
                      key={st}
                      className="px-2 py-0.5 text-[11px] rounded bg-white/5 border border-white/10 text-slate-300"
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      }

      if (key === 'education') {
        return (
          <div className="space-y-2 py-1 max-w-4xl">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="border border-white/10 rounded-lg p-3 bg-white/[0.02] space-y-1"
              >
                <div className={`font-bold ${theme.accent}`}>{edu.degree}</div>
                <div className="text-xs text-slate-300">
                  {edu.institution} — {edu.location} ({edu.period})
                </div>
                <p className="text-xs text-slate-400 pt-1">{edu.details}</p>
              </div>
            ))}
          </div>
        );
      }

      if (key === 'achievements') {
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 py-1 max-w-4xl">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.id}
                className="border border-white/10 rounded-lg p-3 bg-white/[0.02] space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-bold ${theme.accent}`}>
                    {a.platform} — {a.caption}
                  </span>
                  <span className={`text-xs font-bold ${theme.primary}`}>
                    {a.metric}
                    {a.metricSuffix}
                  </span>
                </div>
                <div className="text-xs text-slate-200">{a.label}</div>
                <p className="text-xs text-slate-400">{a.detail}</p>
                {a.url && (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block text-xs underline ${theme.primary} pt-1`}
                  >
                    Profile ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        );
      }

      if (key === 'contact') {
        return (
          <div className="border border-white/10 rounded-lg p-3 bg-white/[0.02] space-y-1.5 max-w-2xl my-1">
            <div className={`font-bold ${theme.accent}`}>// CONTACT CHANNELS</div>
            <div className="text-xs space-y-1 break-all">
              <div>
                <span className="text-slate-400 w-20 sm:w-24 inline-block">EMAIL:</span>
                <a href={`mailto:${PROFILE.email}`} className={`underline ${theme.primary}`}>
                  {PROFILE.email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 w-20 sm:w-24 inline-block">PHONE:</span>
                <a href={PROFILE.phoneHref} className="text-slate-200 hover:underline">
                  {PROFILE.phone}
                </a>
              </div>
              <div>
                <span className="text-slate-400 w-20 sm:w-24 inline-block">GITHUB:</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${theme.primary}`}
                >
                  {PROFILE.github} ↗
                </a>
              </div>
              <div>
                <span className="text-slate-400 w-20 sm:w-24 inline-block">LINKEDIN:</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${theme.primary}`}
                >
                  {PROFILE.linkedin} ↗
                </a>
              </div>
              <div>
                <span className="text-slate-400 w-20 sm:w-24 inline-block">LEETCODE:</span>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${theme.primary}`}
                >
                  {PROFILE.leetcode} ↗
                </a>
              </div>
            </div>
          </div>
        );
      }

      return null;
    },
    [theme]
  );

  const renderNeofetch = useCallback(() => {
    return (
      <div className="py-2 max-w-4xl">
        <div className="text-xs space-y-1 font-mono break-words">
          <div>
            <span className={`font-bold ${theme.accent}`}>shivam</span>@
            <span className={`font-bold ${theme.primary}`}>portfolio</span>
          </div>
          <div className="text-slate-500">----------------------------------</div>
          <div>
            <span className={theme.accent}>Role:</span>{' '}
            <span className="text-slate-200">{PROFILE.role}</span>
          </div>
          <div>
            <span className={theme.accent}>Location:</span>{' '}
            <span className="text-slate-200">{PROFILE.location}</span>
          </div>
          <div>
            <span className={theme.accent}>Core Stack:</span>{' '}
            <span className="text-slate-200">
              Python, LangChain, LangGraph, Qdrant, FastAPI, Node.js, Redis
            </span>
          </div>
          <div>
            <span className={theme.accent}>Projects:</span>{' '}
            <span className="text-slate-200">
              Campus AI Assistant, AI Commander, EventHub (1,000+ users)
            </span>
          </div>
          <div>
            <span className={theme.accent}>Awards:</span>{' '}
            <span className="text-slate-200">
              1st Place TCS Hackathon | 2nd Place Mysterio Bug Bounty | 5 Hackathons
            </span>
          </div>
          <div>
            <span className={theme.accent}>Shell:</span>{' '}
            <span className="text-slate-200">shivam-sh 4.2.0 (Tab autocomplete enabled)</span>
          </div>
          <div className="flex gap-1.5 pt-1.5">
            <span className="w-4 h-2.5 bg-emerald-400 inline-block rounded-xs" />
            <span className="w-4 h-2.5 bg-cyan-400 inline-block rounded-xs" />
            <span className="w-4 h-2.5 bg-violet-400 inline-block rounded-xs" />
            <span className="w-4 h-2.5 bg-rose-400 inline-block rounded-xs" />
            <span className="w-4 h-2.5 bg-[#ffb000] inline-block rounded-xs" />
          </div>
        </div>
      </div>
    );
  }, [theme]);

  const executeCommand = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      const cwdSnapshot = formatPromptPath(cwd);

      if (!trimmed) {
        setEntries((prev) => [
          ...prev,
          { id: nextId.current++, command: '', cwdSnapshot, output: null },
        ]);
        return;
      }

      setCmdHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
      setHistoryIdx(-1);

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);

      let output: React.ReactNode = null;

      switch (cmd) {
        case 'clear':
        case 'cls': {
          setEntries([]);
          return;
        }

        case 'help': {
          output = (
            <div className="space-y-2 py-1 text-xs max-w-3xl">
              <div className={`font-bold ${theme.accent}`}>AVAILABLE COMMANDS:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>neofetch</span>
                  <span className="text-slate-300">System & profile overview</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>whoami</span>
                  <span className="text-slate-300">About Shivam Chaudhary</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>projects</span>
                  <span className="text-slate-300">View all featured projects</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>skills</span>
                  <span className="text-slate-300">Languages, GenAI, Backend & Tools</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>experience</span>
                  <span className="text-slate-300">Work experience & education</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>achievements</span>
                  <span className="text-slate-300">Hackathons, bug bounty & DSA</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>contact</span>
                  <span className="text-slate-300">Email, GitHub, LinkedIn, LeetCode</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>resume</span>
                  <span className="text-slate-300">Open / download resume PDF</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>ls [-la]</span>
                  <span className="text-slate-300">List virtual directory files</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>cd / cat</span>
                  <span className="text-slate-300">Navigate folders & read files</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>theme</span>
                  <span className="text-slate-300">matrix | cyber | amber | dracula</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>matrix</span>
                  <span className="text-slate-300">Toggle Matrix digital rain FX</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>open &lt;key&gt;</span>
                  <span className="text-slate-300">github | linkedin | leetcode | resume</span>
                </div>
                <div>
                  <span className={`${theme.primary} font-bold w-24 inline-block`}>clear</span>
                  <span className="text-slate-300">Clear terminal screen (Ctrl+L)</span>
                </div>
              </div>
              <div className="text-slate-400 pt-1">
                Tip: Press <span className="text-slate-200 font-bold">Tab</span> to autocomplete
                commands & file paths, or <span className="text-slate-200 font-bold">↑/↓</span> for
                history.
              </div>
            </div>
          );
          break;
        }

        case 'neofetch': {
          output = renderNeofetch();
          break;
        }

        case 'whoami': {
          output = renderSectionByKey('about');
          break;
        }

        case 'pwd': {
          const full = cwd.length === 0 ? '/home/shivam' : `/home/shivam/${cwd.join('/')}`;
          output = <span className="text-slate-200">{full}</span>;
          break;
        }

        case 'ls': {
          const showAll = args.some((a) => a.startsWith('-') && a.includes('a'));
          const showLong = args.some((a) => a.startsWith('-') && a.includes('l'));
          const targetArg = args.find((a) => !a.startsWith('-'));
          const res = resolvePath(vfs, cwd, targetArg);

          if (!res.node) {
            output = <span className="text-rose-400">ls: {res.error}</span>;
          } else if (res.node.type === 'file') {
            output = <span className="text-slate-200">{res.node.name}</span>;
          } else {
            const children = Object.values(res.node.children || {}).filter(
              (c) => showAll || !c.name.startsWith('.')
            );
            if (showLong) {
              output = (
                <div className="space-y-0.5 text-xs font-mono overflow-x-auto">
                  <div className="text-slate-400">total {children.length}</div>
                  {children.map((c) => (
                    <div key={c.name} className="flex gap-3 sm:gap-4 whitespace-nowrap">
                      <span className="text-slate-400 w-24 shrink-0">{c.permissions}</span>
                      <span className="text-slate-400 w-12 text-right shrink-0">{c.size}</span>
                      <span className="text-slate-400 w-16 shrink-0">{c.updated}</span>
                      <span
                        onClick={() => {
                          if (c.type === 'dir') executeCommand(`cd ${c.name}`);
                          else executeCommand(`cat ${c.name}`);
                        }}
                        className={`cursor-pointer hover:underline ${
                          c.type === 'dir'
                            ? `${theme.accent} font-bold`
                            : c.name.endsWith('.pdf')
                            ? `${theme.primary} font-bold`
                            : 'text-slate-200'
                        }`}
                      >
                        {c.name}
                        {c.type === 'dir' ? '/' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              );
            } else {
              output = (
                <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs">
                  {children.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        if (c.type === 'dir') executeCommand(`cd ${c.name}`);
                        else executeCommand(`cat ${c.name}`);
                      }}
                      className={`hover:underline ${
                        c.type === 'dir'
                          ? `${theme.accent} font-bold`
                          : c.name.endsWith('.pdf')
                          ? `${theme.primary} font-bold`
                          : 'text-slate-200'
                      }`}
                    >
                      {c.name}
                      {c.type === 'dir' ? '/' : ''}
                    </button>
                  ))}
                </div>
              );
            }
          }
          break;
        }

        case 'cd': {
          const target = args[0] || '~';
          const res = resolvePath(vfs, cwd, target);
          if (!res.node) {
            output = <span className="text-rose-400">cd: {res.error}</span>;
          } else if (res.node.type !== 'dir') {
            output = <span className="text-rose-400">cd: not a directory: {target}</span>;
          } else {
            setCwd(res.pathParts);
            output = null;
          }
          break;
        }

        case 'cat': {
          if (!args[0]) {
            output = <span className="text-rose-400">cat: missing file operand</span>;
            break;
          }
          const res = resolvePath(vfs, cwd, args[0]);
          if (!res.node) {
            output = <span className="text-rose-400">cat: {res.error}</span>;
          } else if (res.node.type === 'dir') {
            output = <span className="text-rose-400">cat: {args[0]}: Is a directory</span>;
          } else if (res.node.renderKey) {
            if (res.node.renderKey === 'resume') {
              window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
            }
            output = renderSectionByKey(res.node.renderKey);
          } else if (res.node.lines) {
            output = (
              <div className="space-y-0.5 text-xs text-slate-300">
                {res.node.lines.map((l, idx) => (
                  <div key={idx}>{l}</div>
                ))}
              </div>
            );
          }
          break;
        }

        case 'projects': {
          output = (
            <div className="space-y-2">
              {PROJECTS.map((p) => (
                <React.Fragment key={p.id}>
                  {renderSectionByKey(`project:${p.id}`)}
                </React.Fragment>
              ))}
            </div>
          );
          break;
        }

        case 'skills': {
          output = (
            <div className="space-y-2">
              {renderSectionByKey('skills:Languages & Libraries')}
              {renderSectionByKey('skills:Generative & Agentic AI')}
              {renderSectionByKey('skills:Backend Development')}
              {renderSectionByKey('skills:Tools & Platforms')}
            </div>
          );
          break;
        }

        case 'experience': {
          output = (
            <div className="space-y-2">
              {renderSectionByKey('experience')}
              {renderSectionByKey('education')}
            </div>
          );
          break;
        }

        case 'education': {
          output = renderSectionByKey('education');
          break;
        }

        case 'achievements': {
          output = renderSectionByKey('achievements');
          break;
        }

        case 'contact': {
          output = renderSectionByKey('contact');
          break;
        }

        case 'resume': {
          window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
          output = renderSectionByKey('resume');
          break;
        }

        case 'open': {
          const target = (args[0] || '').toLowerCase();
          const linkMap: Record<string, string> = {
            github: PROFILE.github,
            linkedin: PROFILE.linkedin,
            leetcode: PROFILE.leetcode,
            resume: PROFILE.resumePath,
            'campus-ai': PROJECTS[0].github || PROFILE.github,
            'campus-ai-assistant': PROJECTS[0].github || PROFILE.github,
            'ai-commander': PROJECTS[1].github || PROFILE.github,
            eventhub: PROJECTS[2].liveUrl || PROJECTS[2].github || PROFILE.github,
          };
          if (linkMap[target]) {
            window.open(linkMap[target], '_blank', 'noopener,noreferrer');
            output = (
              <span className={theme.primary}>
                Opening {target} ➔ {linkMap[target]}
              </span>
            );
          } else {
            output = (
              <span className="text-rose-400">
                open: unknown target &lsquo;{target}&rsquo;. Try: github, linkedin, leetcode,
                resume, campus-ai, ai-commander, eventhub
              </span>
            );
          }
          break;
        }

        case 'theme': {
          const nextTheme = (args[0] || '').toLowerCase() as ThemeKey;
          if (THEMES[nextTheme]) {
            setThemeKey(nextTheme);
            output = (
              <span className={THEMES[nextTheme].primary}>
                Theme switched to [{THEMES[nextTheme].label}]
              </span>
            );
          } else {
            output = (
              <span className="text-slate-300">
                Available themes: {Object.keys(THEMES).join(' | ')} — Usage:{' '}
                <span className={theme.accent}>theme amber</span>
              </span>
            );
          }
          break;
        }

        case 'matrix': {
          setMatrixActive((prev) => !prev);
          output = (
            <span className={theme.primary}>
              Matrix digital rain: {!matrixActive ? 'ENABLED' : 'DISABLED'}
            </span>
          );
          break;
        }

        case 'history': {
          output = (
            <div className="space-y-0.5 text-xs text-slate-300">
              {[...cmdHistory].reverse().map((h, i) => (
                <div key={i}>
                  <span className="text-slate-500 w-8 inline-block">{i + 1}</span>
                  {h}
                </div>
              ))}
            </div>
          );
          break;
        }

        case 'uname': {
          output = (
            <span className="text-slate-200">
              SHIVAM-OS 4.2.0-agentic #1 SMP x86_64 LangGraph/FastAPI GNU/Linux
            </span>
          );
          break;
        }

        case 'date': {
          output = <span className="text-slate-200">{new Date().toString()}</span>;
          break;
        }

        case 'echo': {
          output = <span className="text-slate-200">{args.join(' ')}</span>;
          break;
        }

        case 'ping': {
          const host = args[0] || 'shivam.dev';
          output = (
            <div className="text-xs text-slate-300 space-y-0.5">
              <div>PING {host} (127.0.0.1) 56(84) bytes of data.</div>
              <div>64 bytes from {host}: icmp_seq=1 ttl=64 time=0.042 ms</div>
              <div>64 bytes from {host}: icmp_seq=2 ttl=64 time=0.038 ms</div>
              <div className={theme.primary}>--- {host} ping statistics: 0% packet loss ---</div>
            </div>
          );
          break;
        }

        case 'sudo': {
          const sub = args.join(' ').toLowerCase();
          if (sub.includes('hire')) {
            output = (
              <div className="space-y-1 text-xs">
                <div className={theme.primary}>[sudo] password for recruiter: ********</div>
                <div className={`${theme.accent} font-bold`}>
                  ACCESS GRANTED. Initiating onboarding for {PROFILE.name}...
                </div>
                <div className="text-slate-300">
                  Reach out directly at{' '}
                  <a href={`mailto:${PROFILE.email}`} className={`underline ${theme.primary}`}>
                    {PROFILE.email}
                  </a>{' '}
                  or {PROFILE.phone}.
                </div>
              </div>
            );
          } else if (sub.includes('rm -rf')) {
            output = (
              <span className="text-rose-400 font-bold">
                Nice try! Permission denied — portfolio protected by Agentic Guardrails.
              </span>
            );
          } else {
            output = (
              <span className={theme.accent}>
                shivam-sh: &lsquo;sudo {args.join(' ')}&rsquo; — try &lsquo;sudo hire shivam&rsquo;
              </span>
            );
          }
          break;
        }

        default: {
          output = (
            <span className="text-rose-400">
              Command not found: &lsquo;{cmd}&rsquo;. Type{' '}
              <span className={`${theme.primary} font-bold`}>help</span> to see available commands.
            </span>
          );
        }
      }

      setEntries((prev) => [
        ...prev,
        { id: nextId.current++, command: trimmed, cwdSnapshot, output },
      ]);
    },
    [cwd, vfs, theme, matrixActive, cmdHistory, renderNeofetch, renderSectionByKey]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      setInput('');
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setEntries([]);
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      setEntries((prev) => [
        ...prev,
        {
          id: nextId.current++,
          command: `${input}^C`,
          cwdSnapshot: formatPromptPath(cwd),
          output: null,
        },
      ]);
      setInput('');
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(/\s+/);
      if (parts.length <= 1) {
        const prefix = parts[0].toLowerCase();
        const matches = ALL_COMMANDS.filter((c) => c.startsWith(prefix));
        if (matches.length === 1) {
          setInput(matches[0] + ' ');
        }
      } else {
        const lastArg = parts[parts.length - 1];
        const slashIdx = lastArg.lastIndexOf('/');
        const dirPart = slashIdx >= 0 ? lastArg.slice(0, slashIdx + 1) : '';
        const filePrefix = slashIdx >= 0 ? lastArg.slice(slashIdx + 1) : lastArg;
        const resolved = resolvePath(vfs, cwd, dirPart || '.');
        if (resolved.node && resolved.node.type === 'dir' && resolved.node.children) {
          const candidates = Object.values(resolved.node.children).filter((c) =>
            c.name.startsWith(filePrefix)
          );
          if (candidates.length === 1) {
            const match = candidates[0];
            const completed = `${dirPart}${match.name}${match.type === 'dir' ? '/' : ''}`;
            parts[parts.length - 1] = completed;
            setInput(parts.join(' '));
          }
        }
      }
    }
  };

  return (
    <div
      onClick={focusInput}
      className="relative w-full h-[100dvh] bg-[#050507] text-slate-100 font-mono flex flex-col overflow-hidden"
    >
      <MatrixRain active={matrixActive} color={theme.rain} />

      {/* Subtle CRT scanline overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Full-Display Terminal Container */}
      <div
        className={`relative z-20 flex flex-col w-full h-full border-t border-b sm:border ${theme.border} ${theme.bg} backdrop-blur-xl overflow-hidden`}
      >
        {/* Window Title Bar */}
        <header
          className={`flex items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b ${theme.border} bg-black/60 select-none shrink-0`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/90 inline-block shrink-0" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffb000]/90 inline-block shrink-0" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400/90 inline-block shrink-0" />
            <span className="ml-1.5 text-[11px] sm:text-xs text-slate-400 truncate">
              <span className="sm:hidden">shivam-sh</span>
              <span className="hidden sm:inline">
                shivam@portfolio: {formatPromptPath(cwd)} — shivam-sh
              </span>
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-[11px] overflow-x-auto no-scrollbar shrink-0">
            {(Object.keys(THEMES) as ThemeKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setThemeKey(k);
                }}
                className={`px-1.5 sm:px-2 py-0.5 rounded border transition-colors shrink-0 ${
                  themeKey === k
                    ? `${THEMES[k].primary} ${THEMES[k].border} bg-white/10 font-bold`
                    : 'border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {THEMES[k].label}
              </button>
            ))}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMatrixActive((m) => !m);
              }}
              className={`px-1.5 sm:px-2 py-0.5 rounded border transition-colors shrink-0 ${
                matrixActive
                  ? `${theme.primary} ${theme.border} bg-white/10 font-bold`
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              FX
            </button>
          </div>
        </header>

        {/* Scrollable Terminal Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-3 py-3 sm:p-6 space-y-3 text-xs sm:text-sm leading-relaxed">
          {/* Boot Sequence */}
          {!bootDone && (
            <div className="space-y-1">
              {BOOT_LOGS.slice(0, bootStep).map((line, i) => (
                <div key={i} className={theme.primary}>
                  {line}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setBootDone(true)}
                className="text-xs text-slate-500 underline pt-2"
              >
                [Skip boot]
              </button>
            </div>
          )}

          {/* Welcome Banner + Neofetch */}
          {bootDone && (
            <div className="space-y-2.5 sm:space-y-3 pb-2 border-b border-white/10">
              <pre
                className={`text-[6.2px] xs:text-[8px] sm:text-xs leading-tight overflow-x-auto ${theme.primary}`}
              >
                {ASCII_BANNER.join('\n')}
              </pre>
              {renderNeofetch()}
              <div className="text-xs text-slate-300">
                Type <span className={`${theme.primary} font-bold`}>help</span> to list all
                commands, or tap any quick-command chip below.
              </div>
            </div>
          )}

          {/* Command History Entries */}
          {bootDone &&
            entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                {entry.command !== undefined && (
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <span className={`${theme.promptUser} font-bold`}>shivam@portfolio</span>
                    <span className="text-slate-500">:</span>
                    <span className={`${theme.promptPath} font-bold`}>{entry.cwdSnapshot}</span>
                    <span className="text-slate-400">$</span>
                    <span className="text-slate-100 break-all">{entry.command}</span>
                  </div>
                )}
                {entry.output && <div className="pl-0.5 sm:pl-2">{entry.output}</div>}
              </div>
            ))}

          {/* Active Prompt */}
          {bootDone && (
            <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
              <span className={`${theme.promptUser} font-bold shrink-0 text-xs sm:text-sm`}>
                <span className="sm:hidden">shivam</span>
                <span className="hidden sm:inline">shivam@portfolio</span>
              </span>
              <span className="text-slate-500 shrink-0">:</span>
              <span className={`${theme.promptPath} font-bold shrink-0 text-xs sm:text-sm`}>
                {formatPromptPath(cwd)}
              </span>
              <span className="text-slate-400 shrink-0">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
                placeholder="help, projects, skills..."
                className={`flex-1 bg-transparent outline-none text-slate-100 placeholder:text-slate-600 ${theme.caret} min-w-0 text-base sm:text-sm`}
              />
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Bottom Quick-Command Dock */}
        <footer
          className={`px-3 py-2 border-t ${theme.border} bg-black/70 flex flex-wrap items-center gap-1.5 shrink-0`}
        >
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1 shrink-0 hidden sm:inline">
            Quick:
          </span>
          {QUICK_COMMANDS.map((qCmd) => (
            <button
              key={qCmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (!bootDone) setBootDone(true);
                executeCommand(qCmd);
                focusInput();
              }}
              className={`px-2.5 py-1.5 sm:py-1 rounded text-[11px] border border-white/10 bg-white/[0.04] hover:bg-white/10 ${theme.primary} transition-colors shrink-0`}
            >
              {qCmd}
            </button>
          ))}
        </footer>
      </div>
    </div>
  );
}
