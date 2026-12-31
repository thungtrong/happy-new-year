(function (App) {
  var config = window.LOVE_CONFIG;
  document.documentElement.classList.add("js");

  // Điền chữ từ config vào các thẻ có data-bind="..."
  document.querySelectorAll("[data-bind]").forEach(function (node) {
    var value = App.get(config, node.getAttribute("data-bind"));
    if (value != null) node.textContent = value;
  });

  function initMusic() {
    var audio = document.getElementById("bg-music");
    var toggle = document.getElementById("music-toggle");
    if (!config.music) return function () {};

    audio.src = config.music;
    audio.addEventListener("loadedmetadata", function () {
      toggle.hidden = false;
      if (config.musicStart && audio.currentTime < config.musicStart) audio.currentTime = config.musicStart;
    });
    audio.addEventListener("play", function () { toggle.classList.add("is-playing"); });
    audio.addEventListener("pause", function () { toggle.classList.remove("is-playing"); });
    toggle.addEventListener("click", function () {
      if (audio.paused) audio.play().catch(function () {});
      else audio.pause();
    });
    return function play() {
      audio.play().catch(function () {});
    };
  }

  function initReveal() {
    document.querySelectorAll("[data-reveal]").forEach(function (node) {
      App.onVisible(node, function (target) { target.classList.add("is-visible"); }, 0.15);
    });
  }

  function initHeroFireworks() {
    var hero = document.getElementById("hero");
    var isNewYear = false;
    var heroVisible = true;

    hero.addEventListener("click", function (event) {
      if (event.target.closest("a, button")) return;
      App.fireworks.launch(event.clientX, event.clientY);
    });

    // Sau giao thừa: pháo hoa tự bắn khi đang xem phần đầu trang
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        App.fireworks.auto(isNewYear && heroVisible);
      }, { threshold: 0.3 }).observe(hero);
    }

    return function celebrate(justNow) {
      isNewYear = true;
      App.fireworks.auto(heroVisible);
      if (justNow) {
        App.fireworks.finale(30);
        App.hearts.burst(window.innerWidth / 2, window.innerHeight / 2, 36);
      }
    };
  }

  var playMusic = initMusic();
  var celebrate = initHeroFireworks();

  App.initLoveCounter(config);
  App.initJourney(config);
  App.initLetter(config);
  App.initGallery(config);
  App.initPromises(config);
  App.initQuestion(config);
  initReveal();

  App.initIntro(function onOpen() {
    playMusic();
    App.hearts.start();
    setTimeout(function () {
      App.initCountdown(config, celebrate);
    }, 1200);
  });
})(window.App);
