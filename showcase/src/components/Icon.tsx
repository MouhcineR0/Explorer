type IconName = 'sun' | 'moon' | 'play' | 'menu' | 'grid' | 'arrow' | 'bookmark' | 'calendar' | 'check' | 'chevron' | 'close' | 'compass' | 'download' | 'github' | 'globe' | 'heart' | 'home' | 'map-pin' | 'search' | 'user';

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  const paths: Record<IconName, React.ReactNode> = {
    sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></>,
    moon: <><path d="M20.8 14.3A9.2 9.2 0 0 1 9.7 3.2a9.2 9.2 0 1 0 11.1 11.1Z" /><path d="M17 2v6m-3-3h6" /></>,
    menu: <path d="M3 7h18M3 17h18" />,
    grid: <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />,
    play: <path fill="currentColor" d="M6 4v16l14-8Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bookmark: <path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4Z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M5 21h14" /></>,
    github: <path d="M15 22v-3.9c.04-1-.35-1.96-1.1-2.6 3.6-.4 7.1-2.1 7.1-8A6.2 6.2 0 0 0 19.4 3 5.8 5.8 0 0 0 19.2 0S17.9-.4 15 1.7a15.3 15.3 0 0 0-8 0C4.1-.4 2.8 0 2.8 0a5.8 5.8 0 0 0-.2 3A6.2 6.2 0 0 0 1 7.5c0 5.9 3.5 7.6 7.1 8A3.3 3.3 0 0 0 7 18.1V22" transform="translate(1 1) scale(.83)" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
    'map-pin': <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}
