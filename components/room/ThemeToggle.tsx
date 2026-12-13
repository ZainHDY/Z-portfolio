'use client';

export default function ThemeToggle({ label }: { label: string }) {
  const toggle = () => {
    const root = document.querySelector('.room-root') as HTMLElement | null;
    if (!root) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('th', next); } catch (e) {}
  };
  return (
    <button className="ico" type="button" onClick={toggle} aria-label={label}>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" /></svg>
    </button>
  );
}
