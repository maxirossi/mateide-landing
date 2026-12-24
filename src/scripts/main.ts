type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

const $ = <T extends Element>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element>(s: string) => Array.from(document.querySelectorAll<T>(s));
const track = (event: string, params: Record<string, string> = {}) => window.gtag?.('event', event, params);

// Mobile menu
const menuButton = $<HTMLButtonElement>('[data-menu]');
const menu = $<HTMLElement>('#mobile-menu');
if (menuButton && menu) {
  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', (open ? menuButton.dataset.close : menuButton.dataset.open) ?? '');
  };
  menuButton.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setOpen(false); menuButton.focus(); } });
}

// Language switch keeps the current section
for (const a of $$<HTMLAnchorElement>('a[data-lang]')) {
  a.addEventListener('click', () => {
    const current = $$<HTMLElement>('main section[id]').filter((s) => s.getBoundingClientRect().top <= 120).pop();
    a.hash = current ? current.id : location.hash;
    track('change_language', { language: a.lang });
  });
}

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (el?.dataset.track) track(el.dataset.track);
});

// Screenshot tabs + lightbox
const tabs = $$<HTMLButtonElement>('[role="tab"]');
const shots = $$<HTMLButtonElement>('[data-shot]');
const dialog = $<HTMLDialogElement>('[data-lightbox]');
let index = 0;

function select(i: number, focus = false) {
  index = (i + tabs.length) % tabs.length;
  tabs.forEach((tab, n) => {
    tab.setAttribute('aria-selected', String(n === index));
    tab.tabIndex = n === index ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = n !== index;
  });
  if (focus) tabs[index]?.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(i));
  tab.addEventListener('keydown', (e) => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  });
});

function show(i: number) {
  select(i);
  const shot = shots[index];
  const img = $<HTMLImageElement>('[data-lightbox-img]');
  const title = $<HTMLElement>('[data-lightbox-title]');
  if (!shot || !img || !title) return;
  img.src = shot.dataset.full ?? '';
  img.alt = shot.dataset.alt ?? '';
  title.textContent = shot.dataset.title ?? '';
  track('view_screenshot', { screenshot: shot.dataset.id ?? '' });
}

if (dialog) {
  shots.forEach((shot, i) => shot.addEventListener('click', () => { show(i); dialog.showModal(); }));
  dialog.querySelector('[data-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  const full = dialog.querySelector<HTMLButtonElement>('[data-fullscreen]');
  if (full && !document.fullscreenEnabled) full.hidden = true;
  full?.addEventListener('click', () => void (document.fullscreenElement ? document.exitFullscreen() : dialog.requestFullscreen()));
  dialog.addEventListener('close', () => { if (document.fullscreenElement) void document.exitFullscreen(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  const area = dialog.querySelector<HTMLElement>('[data-swipe]');
  let startX: number | null = null;
  area?.addEventListener('touchstart', (e) => { startX = e.touches.length === 1 ? e.touches[0]!.clientX : null; }, { passive: true });
  area?.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0]!.clientX - startX;
    if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

// Analytics: only when configured, and only after consent
const banner = $<HTMLElement>('[data-consent]');
if (banner) {
  const id = banner.dataset.consent!;
  const load = () => {
    window.dataLayer = window.dataLayer ?? [];
    // gtag.js expects the `arguments` object, not an array
    window.gtag = function () { window.dataLayer!.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.append(script);
  };
  const saved = localStorage.getItem('analytics-consent');
  if (saved === 'yes') load();
  else if (!saved) banner.hidden = false;
  banner.addEventListener('click', (e) => {
    const choice = (e.target as Element).closest<HTMLElement>('[data-choice]')?.dataset.choice;
    if (!choice) return;
    localStorage.setItem('analytics-consent', choice);
    banner.hidden = true;
    if (choice === 'yes') load();
  });
}

export {};
