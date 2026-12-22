/*!
 * Pink Horse Arcade — splash screen helper
 * -----------------------------------------
 * Drop-in full-screen cover art before gameplay. The cover already shows the title.
 *
 *   <script>
 *     window.ARCADE_SPLASH = {
 *       image: '/arcade/splashes/worm.webp',  // required
 *       title: 'WORM',                        // read out by screen readers
 *       music: '/arcade/sfx/worm-music.mp3', // optional
 *       onStart: function () { ... },         // optional callback
 *     };
 *   </script>
 *   <script src="/arcade/splash.js"></script>
 *
 * Hides itself on any pointer/key/gamepad Start. Dispatches
 * window event 'arcade-splash-done'. Idempotent.
 */
(function () {
  "use strict";
  if (window.__arcadeSplash) return;
  var cfg = window.ARCADE_SPLASH;
  if (!cfg || !cfg.image) return;
  window.__arcadeSplash = true;

  var root = document.createElement("div");
  root.id = "arcade-splash";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", (cfg.title || "Game") + " title screen");
  root.innerHTML = '<i></i><img alt=""><b>Tap to start</b>';
  root.querySelector("i").style.backgroundImage = 'url("' + cfg.image + '")';
  root.querySelector("img").src = cfg.image;

  var style = document.createElement("style");
  style.textContent =
    "@font-face{font-family:ArcadeShrikhand;src:url(/arcade/fonts/shrikhand.woff2) format('woff2');font-display:swap}" +
    "#arcade-splash{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#1d0b30;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;transition:opacity .45s ease}" +
    "#arcade-splash i{position:absolute;top:-8%;left:-8%;right:-8%;bottom:-8%;background:center/cover no-repeat;filter:blur(28px) brightness(.62) saturate(1.2)}" +
    "#arcade-splash img{position:relative;height:100%;width:100%;object-fit:contain;animation:arcadeSplashIn .7s cubic-bezier(.2,1.3,.4,1)}" +
    "#arcade-splash b{position:absolute;bottom:max(4vh,18px);left:0;right:0;margin:0 auto;width:max-content;max-width:92%;box-sizing:border-box;padding:.42em 1.5em .5em;border-radius:99px;background:#ffc94a;color:#2a0d3d;font:400 clamp(22px,4.4vmin,44px)/1.1 ArcadeShrikhand,system-ui,sans-serif;white-space:nowrap;box-shadow:0 .2em 0 #c4721c,0 .5em 1em rgba(20,4,36,.5);animation:arcadeSplashPulse 1.5s ease-in-out infinite}" +
    "@keyframes arcadeSplashIn{from{transform:scale(1.08);opacity:0}}" +
    "@keyframes arcadeSplashPulse{50%{transform:scale(1.06)}}" +
    "@media (prefers-reduced-motion:reduce){#arcade-splash img,#arcade-splash b{animation:none}}";
  document.head.appendChild(style);

  var audio = null;
  function tryMusic() {
    if (!cfg.music || audio) return;
    try {
      audio = new Audio(cfg.music);
      audio.loop = !!cfg.musicLoop || cfg.musicLoop == null;
      audio.volume = cfg.musicVolume != null ? cfg.musicVolume : 0.45;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  var done = false;
  function finish(ev) {
    if (done) return;
    done = true;
    if (ev && ev.preventDefault) ev.preventDefault();
    tryMusic();
    root.style.opacity = "0";
    setTimeout(function () {
      if (root.parentNode) root.parentNode.removeChild(root);
      if (typeof cfg.onStart === "function") {
        try {
          cfg.onStart();
        } catch (e) {}
      }
      try {
        window.dispatchEvent(new CustomEvent("arcade-splash-done"));
      } catch (e) {}
    }, 480);
    window.removeEventListener("keydown", finish, true);
    window.removeEventListener("pointerdown", finish, true);
  }

  function mount() {
    (document.body || document.documentElement).appendChild(root);
    // Soft autoplay attempt after first gesture only — music starts on dismiss
    window.addEventListener("keydown", finish, true);
    window.addEventListener("pointerdown", finish, true);
    // Gamepad Start
    var gpTimer = setInterval(function () {
      var pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (var i = 0; i < pads.length; i++) {
        var p = pads[i];
        if (!p) continue;
        if (p.buttons[9] && p.buttons[9].pressed) {
          clearInterval(gpTimer);
          finish();
          return;
        }
        for (var b = 0; b < Math.min(4, p.buttons.length); b++) {
          if (p.buttons[b] && p.buttons[b].pressed) {
            clearInterval(gpTimer);
            finish();
            return;
          }
        }
      }
      if (done) clearInterval(gpTimer);
    }, 100);
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
