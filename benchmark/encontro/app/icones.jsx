const paths = {
  grid: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  chat: 'M20 11.5a8 8 0 0 1-8 8H5l1.5-3A8 8 0 1 1 20 11.5Z',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  filter: 'M4 7h16M4 17h16M9 4v6m6 4v6',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  back: 'M19 12H5m6-6-6 6 6 6',
  heart: 'M12 20 4.7 12.6a4.5 4.5 0 0 1 6.4-6.4l.9.9.9-.9a4.5 4.5 0 0 1 6.4 6.4Z',
  bookmark: 'M6 4h12v17l-6-4-6 4z',
  close: 'm6 6 12 12M18 6 6 18',
  dots: 'M4 12h.01M12 12h.01M20 12h.01',
};

export default function Icon({ name }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={name === 'dots' ? 3.5 : 1.65} strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
