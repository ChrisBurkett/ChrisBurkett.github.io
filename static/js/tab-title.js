// Tab title types itself in with a "~$ " prompt on every page.
// Home: loops a command sequence. Other pages: types "~$ <page title>" and re-types it every 30 s.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var FULL = document.title;
  var isHome = document.documentElement.hasAttribute("data-home");
  var CLEAN = isHome ? FULL : "~$ " + FULL.split(" \u00b7 ")[0];
  var REPEAT_MS = 30000;
  var lines = isHome
    ? ["~$ whoami", "~$ Chris Burkett", "~$ hostname -f", "~$ Cyber and Fires", "~$ cat posts/*", "~$ ./burkett.blog"]
    : [CLEAN];
  var i = 0, n = 0, timer;
  function show(s, caret) { document.title = s + (caret ? "\u258C" : ""); }
  function type() {
    var s = lines[i];
    if (n < s.length) { n++; show(s.slice(0, n), true); timer = setTimeout(type, 70 + Math.random() * 30); return; }
    show(s + " ", true);
    if (isHome) {
      timer = setTimeout(function () { i = (i + 1) % lines.length; n = 0; show("", true); timer = setTimeout(type, 350); }, 1500);
    } else {
      timer = setTimeout(function () { n = 0; show("", true); timer = setTimeout(type, 350); }, REPEAT_MS);
    }
  }
  function settle() { clearTimeout(timer); document.title = CLEAN; }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { settle(); } else { i = 0; n = 0; type(); }
  });
  addEventListener("pagehide", settle);
  type();
})();
