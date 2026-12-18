export function usePathname() { return globalThis.__pad || '/'; }
export function useRouter() { return { push: (u) => { window.location.href = u; } }; }
export function notFound() { throw new Error('NOT_FOUND'); }
