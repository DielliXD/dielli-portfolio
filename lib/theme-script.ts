/*
 * Plain (server-safe) module: app/layout.tsx is a Server Component, so it must not
 * import strings from a "use client" file (it would get a client reference, not the string).
 */
export const THEME_STORAGE_KEY = "theme";

/**
 * Runs before paint (inlined in <head>) so there's no flash of the wrong theme.
 * Stored choice wins; otherwise follow the system, defaulting to dark.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var d=t?t==='dark':!window.matchMedia('(prefers-color-scheme: light)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;
