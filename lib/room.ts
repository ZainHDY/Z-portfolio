import type { Locale } from '@/components/room/strings';
import type { ChessStats } from '@/lib/chess';

export type NbPage = { t: string; l: string[]; raw?: string };
export type RoomData = {
  locale: Locale;
  name: string;
  initials: string;
  headline: string;
  accent?: string;
  lede: string;
  about: string;
  frameImage?: string;
  frameCaption?: string;
  projects: { title: string; slug: string; tag: string }[];
  experience: { role: string; organization: string; startDate?: string; endDate?: string; current?: boolean }[];
  resumeUrl?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  bookmarks: { label: string; url: string }[];
  posts: { url: string; excerpt: string; date?: string }[];
  nb: NbPage[];
  chess?: ChessStats | null;
};

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** Only http(s) and mailto links are allowed through from CMS data. */
export function safeUrl(u?: string | null): string | undefined {
  if (!u) return undefined;
  const v = String(u).trim();
  return /^(https?:\/\/|mailto:)/i.test(v) ? v : undefined;
}

export function blocksToText(blocks: any): string {
  if (!Array.isArray(blocks)) return '';
  return blocks
    .filter((b) => b && b._type === 'block' && Array.isArray(b.children))
    .map((b) => b.children.map((c: any) => c.text || '').join(''))
    .filter(Boolean)
    .join('\n\n');
}

export function initialsOf(name?: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => Array.from(p)[0]).join('') || 'Z';
}

/** Split text into lines of at most `width` characters (the notebook fits about 22). */
export function wrapLines(text: string, width = 22): string[] {
  const out: string[] = [];
  for (const para of String(text || '').split(/\n/)) {
    if (!para.trim()) { out.push(''); continue; }
    let line = '';
    for (let word of para.trim().split(/\s+/)) {
      while (Array.from(word).length > width) {
        const chars = Array.from(word);
        if (line) { out.push(line); line = ''; }
        out.push(chars.slice(0, width).join(''));
        word = chars.slice(width).join('');
      }
      if (!line) line = word;
      else if (Array.from(line + ' ' + word).length <= width) line += ' ' + word;
      else { out.push(line); line = word; }
    }
    if (line) out.push(line);
  }
  while (out.length && out[out.length - 1] === '') out.pop();
  return out;
}

/** Each Sanity notebook entry becomes one or more pages of at most 9 text lines. */
export function buildNotebook(entries: { title?: string; text?: string }[], emptyTitle: string, emptyText: string): NbPage[] {
  // One page per entry with the raw text. The browser wraps and paginates it by measured width (initRoom.ts),
  // because character counts are wrong for Arabic and proportional fonts. `l` is the character-count fallback.
  const pages: NbPage[] = entries.map((e) => ({ t: e.title || '', l: wrapLines(e.text || '').slice(0, 9), raw: e.text || '' }));
  if (!pages.length) pages.push({ t: emptyTitle, l: wrapLines(emptyText).slice(0, 9), raw: emptyText });
  return pages;
}

export function linesToParas(lines: string[]): string[] {
  const paras: string[] = [];
  let cur: string[] = [];
  for (const l of lines) {
    if (!l) { if (cur.length) paras.push(cur.join(' ')); cur = []; } else cur.push(l);
  }
  if (cur.length) paras.push(cur.join(' '));
  return paras;
}
