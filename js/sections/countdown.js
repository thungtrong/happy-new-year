(function (App) {
  // Thêm ?countdown=10 vào cuối link để thử cảnh giao thừa sau 10 giây
  function resolveTarget(config) {
    var params = new URLSearchParams(window.location.search);
    if (params.has("countdown")) {
      return Date.now() + (Number(params.get("countdown")) || 0) * 1000;
    }
    return new Date(config.newYear).getTime();
  }

  App.initCountdown = function (config, onNewYear) {
    var target = resolveTarget(config);
    var box = document.getElementById("countdown");
    var finalNumber = document.getElementById("countdown-final");
    var celebrate = document.getElementById("celebrate");
    var units = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      minutes: document.getElementById("cd-minutes"),
      seconds: document.getElementById("cd-seconds")
    };
    var timer = null;

    var monthsAtNewYear = App.monthsBetween(new Date(config.startDate), new Date(config.newYear)).months;
    document.getElementById("celebrate-months").textContent = monthsAtNewYear;

    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        box.hidden = true;
        finalNumber.hidden = true;
        celebrate.hidden = false;
        // justNow = vừa đúng khoảnh khắc giao thừa (đang mở trang lúc đếm ngược về 0)
        onNewYear(diff > -3000);
        return;
      }

      var totalSeconds = Math.ceil(diff / 1000);
      if (totalSeconds <= 10) {
        box.hidden = true;
        finalNumber.hidden = false;
        if (finalNumber.textContent !== String(totalSeconds)) {
          finalNumber.textContent = totalSeconds;
          finalNumber.style.animation = "none";
          void finalNumber.offsetWidth;
          finalNumber.style.animation = "";
        }
        return;
      }

      units.days.textContent = App.pad(Math.floor(totalSeconds / 86400));
      units.hours.textContent = App.pad(Math.floor(totalSeconds % 86400 / 3600));
      units.minutes.textContent = App.pad(Math.floor(totalSeconds % 3600 / 60));
      units.seconds.textContent = App.pad(totalSeconds % 60);
    }

    tick();
    if (target > Date.now()) timer = setInterval(tick, 250);
  };
})(window.App);
