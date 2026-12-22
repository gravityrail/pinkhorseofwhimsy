// For games with their own controller support: hold Select + Start for about a second to return to the arcade.
// Games that load /arcade/controls.js already have this.
(function () {
  "use strict";
  var since = 0;
  function loop(now) {
    var pads = navigator.getGamepads ? navigator.getGamepads() : [], on = false;
    for (var i = 0; i < pads.length; i++) {
      var b = pads[i] && pads[i].buttons;
      if (b && b[8] && b[9] && b[8].pressed && b[9].pressed) on = true;
    }
    since = on ? since || now : 0;
    if (on && now - since > 900) { location.href = "/arcade/"; return; }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
