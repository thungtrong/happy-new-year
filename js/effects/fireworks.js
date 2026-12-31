(function (App) {
  var canvas = document.getElementById("fireworks");
  var ctx = canvas.getContext("2d");
  var COLORS = ["#ff4d8d", "#ffd166", "#ff8fab", "#b388ff", "#5ce1e6", "#ff6b6b", "#ffe08a", "#7cf29a"];
  var GOLD = "#ffcf6b";
  var GRAVITY = 0.12;
  var MAX_PARTICLES = 4000;
  var TYPES = ["peony", "peony", "heart", "willow", "ring"];
  var width = 0;
  var height = 0;
  var rockets = [];
  var particles = [];
  var running = false;
  var autoTimer = null;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function pickColor() {
    return COLORS[Math.floor(Math.random() * COLORS.length)];
  }

  function addParticle(x, y, vx, vy, color, options) {
    if (particles.length >= MAX_PARTICLES) return;
    particles.push({
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      alpha: 1,
      color: color,
      size: options.size || App.random(1.4, 2.6),
      decay: App.random(options.decay[0], options.decay[1]),
      gravity: options.gravity,
      friction: options.friction,
      glitter: Math.random() < 0.5
    });
  }

  // Các kiểu pháo: peony (cầu tròn), heart (trái tim), willow (liễu vàng rủ xuống lâu), ring (vòng tròn)
  function explode(x, y, color, type) {
    var i;
    var count;
    var power = App.random(3.4, 5.2);
    var base = { decay: [0.006, 0.011], gravity: 0.035, friction: 0.982 };

    if (type === "heart") {
      count = 90;
      for (i = 0; i < count; i++) {
        var t = (i / count) * Math.PI * 2;
        var hx = Math.pow(Math.sin(t), 3);
        var hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
        addParticle(x, y, hx * power, hy * power, color, base);
      }
    } else if (type === "willow") {
      count = 110;
      for (i = 0; i < count; i++) {
        var wa = Math.random() * Math.PI * 2;
        var ws = Math.random() * power * 0.9;
        addParticle(x, y, Math.cos(wa) * ws, Math.sin(wa) * ws, GOLD,
          { decay: [0.0035, 0.0065], gravity: 0.03, friction: 0.975, size: App.random(1.2, 2) });
      }
    } else if (type === "ring") {
      count = 70;
      var tilt = App.random(0.4, 1);
      for (i = 0; i < count; i++) {
        var ra = (i / count) * Math.PI * 2;
        addParticle(x, y, Math.cos(ra) * power, Math.sin(ra) * power * tilt, color, base);
      }
      for (i = 0; i < 30; i++) {
        var ca = Math.random() * Math.PI * 2;
        addParticle(x, y, Math.cos(ca) * power * 0.35, Math.sin(ca) * power * 0.35, pickColor(), base);
      }
    } else {
      count = 120;
      var second = pickColor();
      for (i = 0; i < count; i++) {
        var pa = Math.random() * Math.PI * 2;
        var ps = Math.sqrt(Math.random()) * power;
        addParticle(x, y, Math.cos(pa) * ps, Math.sin(pa) * ps, i % 4 === 0 ? second : color, base);
      }
    }
  }

  function launch(targetX, targetY) {
    if (!width) resize();
    var tx = targetX != null ? targetX : width * App.random(0.12, 0.88);
    var ty = targetY != null ? targetY : height * App.random(0.1, 0.38);
    var startX = tx + App.random(-60, 60);
    var vy = -Math.sqrt(2 * GRAVITY * Math.max(height - ty, 80));
    var frames = Math.abs(vy) / GRAVITY;
    rockets.push({
      x: startX,
      y: height,
      vx: (tx - startX) / frames,
      vy: vy,
      color: pickColor(),
      type: TYPES[Math.floor(Math.random() * TYPES.length)]
    });
    start();
  }

  function step() {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    rockets = rockets.filter(function (r) {
      r.x += r.vx;
      r.y += r.vy;
      r.vy += GRAVITY;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff3d6";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      if (r.vy >= 0) {
        explode(r.x, r.y, r.color, r.type);
        return false;
      }
      return true;
    });

    particles = particles.filter(function (p) {
      p.vx *= p.friction;
      p.vy = p.vy * p.friction + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) return false;
      // Lấp lánh ở cuối đời hạt
      if (p.glitter && p.alpha < 0.45 && Math.random() < 0.4) return true;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;

    if (rockets.length || particles.length || autoTimer) {
      requestAnimationFrame(step);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(step);
  }

  // Bắn liên tiếp `count` quả pháo hoa
  function show(count, interval) {
    for (var i = 0; i < count; i++) {
      setTimeout(function () { launch(); }, i * (interval || 280));
    }
  }

  // Màn pháo hoa dài `seconds` giây, kết thúc bằng một loạt bắn cùng lúc
  function finale(seconds) {
    var endAt = Date.now() + seconds * 1000;
    (function next() {
      if (Date.now() >= endAt) {
        show(8, 60);
        return;
      }
      launch();
      if (Math.random() < 0.45) launch();
      setTimeout(next, App.random(250, 550));
    })();
  }

  // Bật/tắt pháo hoa tự động bắn
  function auto(enabled) {
    if (enabled && !autoTimer && !App.reducedMotion) {
      autoTimer = setInterval(function () {
        if (document.hidden) return;
        launch();
        if (Math.random() < 0.3) setTimeout(launch, 250);
      }, 1100);
      launch();
    } else if (!enabled && autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  window.addEventListener("resize", resize);
  resize();

  App.fireworks = { launch: launch, show: show, finale: finale, auto: auto };
})(window.App);
