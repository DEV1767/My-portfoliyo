// src/lib/vfs.ts
// Virtual File System & Command Data derived strictly from src/lib/data.ts

import {
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  ACHIEVEMENTS,
} from './data';

export type VfsNodeType = 'dir' | 'file';

export interface VfsNode {
  name: string;
  type: VfsNodeType;
  permissions: string;
  size: string;
  updated: string;
  children?: Record<string, VfsNode>;
  renderKey?: string;
  lines?: string[];
}

export function buildVfs(): VfsNode {
  const projectFiles: Record<string, VfsNode> = {};
  for (const p of PROJECTS) {
    const fileName = `${p.id}.md`;
    projectFiles[fileName] = {
      name: fileName,
      type: 'file',
      permissions: '-rw-r--r--',
      size: `${p.description.length + p.features.join('').length}B`,
      updated: 'Dec 2026',
      renderKey: `project:${p.id}`,
    };
  }

  return {
    name: '~',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    size: '4.0K',
    updated: 'Dec 2026',
    children: {
      'about.txt': {
        name: 'about.txt',
        type: 'file',
        permissions: '-rw-r--r--',
        size: '1.2K',
        updated: 'Dec 2026',
        renderKey: 'about',
      },
      'resume.pdf': {
        name: 'resume.pdf',
        type: 'file',
        permissions: '-rwxr-xr-x',
        size: '184K',
        updated: 'Dec 2026',
        renderKey: 'resume',
      },
      projects: {
        name: 'projects',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        size: '4.0K',
        updated: 'Dec 2026',
        children: projectFiles,
      },
      skills: {
        name: 'skills',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        size: '4.0K',
        updated: 'Dec 2026',
        children: {
          'languages.json': {
            name: 'languages.json',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '512B',
            updated: 'Dec 2026',
            renderKey: 'skills:Languages & Libraries',
          },
          'genai.json': {
            name: 'genai.json',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '890B',
            updated: 'Dec 2026',
            renderKey: 'skills:Generative & Agentic AI',
          },
          'backend.json': {
            name: 'backend.json',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '640B',
            updated: 'Dec 2026',
            renderKey: 'skills:Backend Development',
          },
          'tools.json': {
            name: 'tools.json',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '410B',
            updated: 'Dec 2026',
            renderKey: 'skills:Tools & Platforms',
          },
        },
      },
      experience: {
        name: 'experience',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        size: '4.0K',
        updated: 'Dec 2026',
        children: {
          'indalnova.log': {
            name: 'indalnova.log',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '1.4K',
            updated: 'Dec 2026',
            renderKey: 'experience',
          },
          'education.txt': {
            name: 'education.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            size: '420B',
            updated: 'Dec 2026',
            renderKey: 'education',
          },
        },
      },
      'achievements.txt': {
        name: 'achievements.txt',
        type: 'file',
        permissions: '-rw-r--r--',
        size: '980B',
        updated: 'Dec 2026',
        renderKey: 'achievements',
      },
      'contact.txt': {
        name: 'contact.txt',
        type: 'file',
        permissions: '-rw-r--r--',
        size: '380B',
        updated: 'Dec 2026',
        renderKey: 'contact',
      },
      '.secrets': {
        name: '.secrets',
        type: 'file',
        permissions: '-r--------',
        size: '64B',
        updated: 'Dec 2026',
        lines: [
          'ACCESS_LEVEL=ROOT_ENGINEER',
          `MOTTO="${PROFILE.quote}"`,
          'DEEPEVAL_FAITHFULNESS=1.00',
          'STATUS=SEEKING_BACKEND_OR_GENAI_ROLE',
        ],
      },
    },
  };
}

export function resolvePath(
  root: VfsNode,
  cwd: string[],
  inputPath?: string
): { node: VfsNode | null; pathParts: string[]; error?: string } {
  if (!inputPath || inputPath === '.') {
    return walkParts(root, cwd);
  }

  let parts: string[];
  if (inputPath === '~' || inputPath === '/') {
    parts = [];
  } else if (inputPath.startsWith('~/')) {
    parts = inputPath.slice(2).split('/').filter(Boolean);
  } else if (inputPath.startsWith('/')) {
    parts = inputPath.slice(1).split('/').filter(Boolean);
  } else {
    parts = [...cwd, ...inputPath.split('/').filter(Boolean)];
  }

  const normalized: string[] = [];
  for (const segment of parts) {
    if (segment === '.') continue;
    if (segment === '..') {
      normalized.pop();
    } else {
      normalized.push(segment);
    }
  }

  return walkParts(root, normalized);
}

function walkParts(
  root: VfsNode,
  parts: string[]
): { node: VfsNode | null; pathParts: string[]; error?: string } {
  let current: VfsNode = root;
  for (const seg of parts) {
    if (current.type !== 'dir' || !current.children || !current.children[seg]) {
      return {
        node: null,
        pathParts: parts,
        error: `No such file or directory: ${parts.join('/')}`,
      };
    }
    current = current.children[seg];
  }
  return { node: current, pathParts: parts };
}

export function formatPromptPath(cwd: string[]): string {
  return cwd.length === 0 ? '~' : `~/${cwd.join('/')}`;
}

export { PROFILE, SKILL_GROUPS, PROJECTS, EXPERIENCE, EDUCATION, ACHIEVEMENTS };
