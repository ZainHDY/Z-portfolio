export type ChessStats = {
  username: string;
  url: string;
  rapid?: number;
  blitz?: number;
  bullet?: number;
  record?: { win: number; loss: number; draw: number };
};

const USERNAME = /^[A-Za-z0-9_-]{3,25}$/;
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

/** Pure parser for chess.com's public /pub/player/{user}/stats payload. */
export function parseChessStats(username: string, json: any): ChessStats {
  const rapid = json?.chess_rapid;
  const rec = rapid?.record;
  return {
    username,
    url: `https://www.chess.com/member/${username}`,
    rapid: num(rapid?.last?.rating),
    blitz: num(json?.chess_blitz?.last?.rating),
    bullet: num(json?.chess_bullet?.last?.rating),
    record: rec && num(rec.win) !== undefined ? { win: rec.win, loss: num(rec.loss) ?? 0, draw: num(rec.draw) ?? 0 } : undefined,
  };
}

/** Live ratings from chess.com's public API (no key). Cached an hour; any failure degrades to a profile link only. */
export async function getChessStats(raw?: string | null): Promise<ChessStats | null> {
  const username = (raw || '').trim().replace(/^@/, '');
  if (!USERNAME.test(username)) return null;
  const fallback: ChessStats = { username, url: `https://www.chess.com/member/${username}` };
  try {
    const res = await fetch(`https://api.chess.com/pub/player/${username.toLowerCase()}/stats`, {
      headers: { 'User-Agent': 'zainhdy.me portfolio (personal site)' },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return fallback;
    return parseChessStats(username, await res.json());
  } catch {
    return fallback;
  }
}
