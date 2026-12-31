(function (App) {
  var layer = document.getElementById("hearts-layer");
  var COLORS = ["#ff6f91", "#ff9eb5", "#ffb36b", "#b799f0", "#ff4f79", "#ffd166"];
  var MAX_FLOATING = 24;
  var timer = null;

  function color() {
    return COLORS[Math.floor(Math.random() * COLORS.length)];
  }

  function spawn() {
    if (document.hidden || layer.childElementCount >= MAX_FLOATING) return;
    var heart = App.el("span", "heart", "\u2665");
    heart.style.setProperty("--x", App.random(0, 100) + "vw");
    heart.style.setProperty("--size", App.random(12, 30) + "px");
    heart.style.setProperty("--duration", App.random(8, 14) + "s");
    heart.style.setProperty("--drift", App.random(-80, 80) + "px");
    heart.style.setProperty("--rotate", App.random(-40, 40) + "deg");
    heart.style.setProperty("--color", color());
    heart.addEventListener("animationend", function () { heart.remove(); });
    layer.appendChild(heart);
  }

  function start() {
    if (timer || App.reducedMotion) return;
    spawn();
    timer = setInterval(spawn, 700);
  }

  // Tim bung ra từ một điểm (x, y) trên màn hình
  function burst(x, y, count) {
    var total = count || 18;
    for (var i = 0; i < total; i++) {
      var angle = (i / total) * Math.PI * 2;
      var distance = App.random(80, 180);
      var heart = App.el("span", "heart heart--burst", "\u2665");
      heart.style.setProperty("--x", x + "px");
      heart.style.setProperty("--y", y + "px");
      heart.style.setProperty("--dx", Math.cos(angle) * distance + "px");
      heart.style.setProperty("--dy", Math.sin(angle) * distance + "px");
      heart.style.setProperty("--size", App.random(16, 32) + "px");
      heart.style.setProperty("--color", color());
      heart.addEventListener("animationend", function (event) { event.target.remove(); });
      layer.appendChild(heart);
    }
  }

  App.hearts = { start: start, burst: burst };
})(window.App);
