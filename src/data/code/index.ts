import { readFileSync } from 'node:fs';
export interface CodeEntry { slug: string; title: string; category: string; year: string; description: string; tags: string[]; date: string; notebooks: string[]; notebookTitles?: Record<string, { en: string; vi: string }>; vi?: { title: string; category: string; description: string; tags: string[] }; }

const modules = import.meta.glob<{ default: CodeEntry }>('./*/index.ts', { eager: true });
export const codeEntries = Object.values(modules).map(module => {
  const entry = module.default;
  const files = entry.notebooks.map(path => {
    const notebook = JSON.parse(readFileSync(`public/${path}`, 'utf8'));
    const content = notebook.cells.map((cell: { source: string | string[] }) => Array.isArray(cell.source) ? cell.source.join('') : cell.source).join(' ');
    const name = path.split('/').pop()!;
    return {
      path,
      name,
      title: entry.notebookTitles?.[name]?.en || name,
      titleVi: entry.notebookTitles?.[name]?.vi || name,
      slug: name.replace(/\.ipynb$/, ''),
      minutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200))
    };
  });
  return { ...entry, files, minutes: files.reduce((total, file) => total + file.minutes, 0) };
}).sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title));
