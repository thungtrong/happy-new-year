(function (App) {
  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  // "7 tháng" hoặc "6 tháng 30 ngày"
  function renderMain(node, months, days) {
    node.textContent = "";
    var parts = [];
    if (months > 0) parts.push([months, "tháng"]);
    if (days > 0 || months === 0) parts.push([days, "ngày"]);
    parts.forEach(function (part, index) {
      if (index > 0) node.appendChild(document.createTextNode(" "));
      node.appendChild(App.el("span", null, part[0]));
      node.appendChild(document.createTextNode(" " + part[1]));
    });
  }

  App.initLoveCounter = function (config) {
    var start = new Date(config.startDate);
    var main = document.getElementById("c-main");
    var fields = {
      totalDays: document.getElementById("c-total-days"),
      hours: document.getElementById("c-hours"),
      minutes: document.getElementById("c-minutes"),
      seconds: document.getElementById("c-seconds")
    };
    var note = document.getElementById("anniversary-note");
    var lastMainKey = "";

    document.getElementById("start-date-text").textContent = App.formatDate(start);

    function update() {
      var now = new Date();
      var totalSeconds = Math.floor(Math.max(now - start, 0) / 1000);
      var calendar = App.monthsBetween(start, now);

      var mainKey = calendar.months + "-" + calendar.days;
      if (mainKey !== lastMainKey) {
        lastMainKey = mainKey;
        renderMain(main, calendar.months, calendar.days);
      }

      fields.totalDays.textContent = Math.floor(totalSeconds / 86400).toLocaleString("vi-VN");
      fields.hours.textContent = App.pad(Math.floor(totalSeconds % 86400 / 3600));
      fields.minutes.textContent = App.pad(Math.floor(totalSeconds % 3600 / 60));
      fields.seconds.textContent = App.pad(totalSeconds % 60);

      var nextMonths = calendar.months + 1;
      var daysLeft = Math.round((startOfDay(calendar.nextAnniversary) - startOfDay(now)) / App.DAY_MS);
      if (calendar.months > 0 && calendar.days === 0) {
        note.textContent = "Hôm nay là kỷ niệm " + calendar.months + " tháng của chúng mình \u2665";
      } else if (daysLeft === 1) {
        note.textContent = "Ngày mai là tròn " + nextMonths + " tháng yêu nhau \u2665";
      } else {
        note.textContent = "Còn " + daysLeft + " ngày nữa là tròn " + nextMonths + " tháng yêu nhau \u2665";
      }
    }

    update();
    setInterval(update, 1000);
  };
})(window.App);
