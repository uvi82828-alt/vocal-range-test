// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>;
// the platform ships no stylesheet of its own, so the site's look is this
// recipe and the styles its engineer writes. Rules that fetch, execute or
// cover the page are not allowed in it.
export const recipeStyles: string = ":root{--background:#101417;--surface:#1b2226;--text:#f2f4f3;--accent:#e57955;--secondary:#a4c8c0;--focus:#f8d778;color-scheme:dark}html{scroll-behavior:smooth}body{margin:0;background:var(--background);color:var(--text);font-family:Arial,sans-serif;line-height:1.6}button,input{font:inherit}button,a,input{transition:color .18s ease,background-color .18s ease,border-color .18s ease}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus);outline-offset:3px}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}";
