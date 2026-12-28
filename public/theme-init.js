// Runs in <head> before first paint so the page never flashes the wrong theme.
// Kept as a classic (non-module) script in /public because modules are deferred.
// The toggle button logic lives in src/js/theme.js.
const root = document.documentElement;
root.classList.add("js");

let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {}

const dark = saved
  ? saved === "dark"
  : matchMedia("(prefers-color-scheme: dark)").matches;
root.classList.toggle("dark", dark);
