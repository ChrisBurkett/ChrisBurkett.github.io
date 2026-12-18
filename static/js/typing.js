// Types the prompt command character by character, then fades the page content in.
// Speed per page: set data-speed="<ms per character>" on the .cmd element (see layouts/).
// Tweak these numbers to change the feel:
const MS_PER_CHAR = 25;   // default typing speed (post/tag pages)
const REVEAL_DELAY = 400; // pause after typing before content fades in (ms)

(function () {
  const root = document.documentElement;
  const focusSearch = () => { const i = document.querySelector(".search-box input"); if (i) i.focus(); };
  const cmd = document.querySelector("main .cmd.is-typing");
  if (!root.classList.contains("typing") || !cmd) { root.classList.remove("typing"); focusSearch(); return; }
  const speed = parseInt(cmd.dataset.speed, 10) || MS_PER_CHAR;
  const text = cmd.textContent;
  cmd.textContent = "";
  cmd.classList.add("with-caret");
  let i = 0, done = false;
  const reveal = () => { if (done) return; done = true; cmd.classList.remove("with-caret"); root.classList.add("revealed"); focusSearch(); };
  const tick = () => {
    cmd.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, speed + Math.random() * speed * 0.3);
    else setTimeout(reveal, REVEAL_DELAY);
  };
  setTimeout(tick, 250);
  setTimeout(reveal, 10000); // safety net
})();
