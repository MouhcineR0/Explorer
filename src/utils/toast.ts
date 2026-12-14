export type Toast = {
  message: string;
  kind: 'error' | 'success' | 'info';
};

type Host = (toast: Toast | null) => void;
const hosts: Host[] = [];
let current: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

// Native modals sit above the app window. Only the topmost host should announce a toast.
export function registerToastHost(host: Host) {
  hosts.at(-1)?.(null);
  hosts.push(host);
  host(current);
  return () => {
    const index = hosts.indexOf(host);
    if (index < 0) return;
    hosts.splice(index, 1);
    if (index === hosts.length) hosts.at(-1)?.(current);
  };
}

export function dismissToast() {
  clearTimeout(timer);
  current = null;
  hosts.at(-1)?.(null);
}

export function showToast(message: string, kind: Toast['kind'] = 'error', background = false) {
  if (current && (background || current.message === message)) return;
  clearTimeout(timer);
  current = { message, kind };
  hosts.at(-1)?.(current);
  timer = setTimeout(dismissToast, kind === 'success' ? 3000 : 5500);
}
