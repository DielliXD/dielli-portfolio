/*
 * Hero typing intro: plays once per browser session.
 *
 * `heroIntroScript` runs before first paint (plain inline script in the <head> of
 * app/layout.tsx). On the first visit of the session, with motion allowed, it
 * sets html[data-hero="play"], which hides the typed text and the fade-in
 * items so nothing flashes before React starts typing. Without the attribute
 * the server-rendered hero is already complete.
 */
export const HERO_INTRO_KEY = "dielli:hero-typed";

export const heroIntroScript = `(function(){try{if(!sessionStorage.getItem("${HERO_INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-hero","play")}}catch(e){}})();`;
