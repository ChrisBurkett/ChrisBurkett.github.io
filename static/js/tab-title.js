// Tab title: the browser tab types itself in with a "~$ " prompt on every page.
// Home page loops a command sequence; other pages type "~$ <page title>" once and stay.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var FULL = document.title;
  var isHome = document.documentElement.hasAttribute("data-home");
  var lines = isHome
    ? ["~$ whoami", "~$ Chris Burkett", "~$ hostname -f", "~$ Cyber and Fires", "~$ cat posts/*", "~$ ./burkett.blog"]
    : ["~$ " + FULL.split(" \u00b7 ")[0]];
  var i = 0, n = 0, timer;
  function show(s, caret) { document.title = s + (caret ? "\u258C" : ""); }
  function type() {
    var s = lines[i];
    if (n < s.length) { n++; show(s.slice(0, n), true); timer = setTimeout(type, 70 + Math.random() * 30); return; }
    if (!isHome) { show(s, false); return; }
    timer = setTimeout(function () { i = (i + 1) % lines.length; n = 0; show("", true); timer = setTimeout(type, 350); }, 1500);
  }
  if (isHome) {
    document.addEventListener("visibilitychange", function () {
      clearTimeout(timer);
      if (document.hidden) { document.title = FULL; } else { n = 0; type(); }
    });
  }
  type();
})();
