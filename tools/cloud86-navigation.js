let serverPath = '/';
export function setPath(path) { serverPath = path; }
export function usePathname() { return typeof window === 'undefined' ? serverPath : window.location.pathname; }
export function useRouter() { return { push: (url) => window.location.assign(url), replace: (url) => window.location.replace(url), back: () => window.history.back() }; }
export function notFound() { throw new Error('Pagina niet gevonden'); }
