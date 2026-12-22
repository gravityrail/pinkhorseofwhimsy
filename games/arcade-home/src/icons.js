const s = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra}</svg>`;
export const ICON = {
  cube: s('<path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z"/><path d="M4.3 7.4 12 11.6l7.7-4.2M12 11.6v9.2"/>'), stick: s('<circle cx="12" cy="5.6" r="3.2" fill="currentColor"/><path d="M12 9v6M4 20.5v-3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3z"/>'),
  chip: s('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 4v6h8V4M8 20v-5h8v5"/>'), map: s('<path d="m3 6 6-2.4 6 2.4 6-2.4v14.8L15 20.8l-6-2.4-6 2.4zM9 3.6v14.8M15 6v14.8"/>'),
  lock: s('<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.4a4 4 0 0 1 8 0v3.1M12 15v2.4"/>'), open: s('<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.4a4 4 0 0 1 7.7-1.5M12 15v2.4"/>'),
  grid: s('<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>'),
  on: s('<path d="M4 9.5v5h3.6L13 19V5L7.6 9.5z" fill="currentColor"/><path d="M16.4 8.8a4.6 4.6 0 0 1 0 6.4M19 6a8.6 8.6 0 0 1 0 12"/>'), off: s('<path d="M4 9.5v5h3.6L13 19V5L7.6 9.5z" fill="currentColor"/><path d="m17 9.5 5 5M22 9.5l-5 5"/>'),
  left: s('<path d="m15 4.5-7.5 7.5 7.5 7.5"/>'), right: s('<path d="m9 4.5 7.5 7.5L9 19.5"/>'), close: s('<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>'), del: s('<path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/>'), home: s('<path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5"/>'),
};
