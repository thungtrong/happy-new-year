(function (App) {
  App.initQuestion = function (config) {
    var area = document.getElementById("question-area");
    var yes = document.getElementById("btn-yes");
    var no = document.getElementById("btn-no");
    var answer = document.getElementById("answer");
    var attempts = 0;

    // Nút "Không" chạy trốn mỗi khi em định bấm
    function runAway(event) {
      if (event) event.preventDefault();
      attempts += 1;
      var texts = config.question.noTexts;
      no.textContent = texts[attempts % texts.length];
      yes.style.setProperty("--grow", Math.min(1 + attempts * 0.12, 1.8));

      no.classList.add("is-running");
      var maxX = Math.max(area.clientWidth - no.offsetWidth, 0);
      var maxY = Math.max(area.clientHeight - no.offsetHeight, 0);
      var spot = freeSpot(maxX, maxY);
      no.style.left = spot.x + "px";
      no.style.top = spot.y + "px";
    }

    // Vùng nút "Có" sẽ chiếm sau khi phóng to (tính theo kích thước cuối, không theo animation đang chạy)
    function yesBox() {
      var scale = Math.min(1 + attempts * 0.12, 1.8);
      var w = yes.offsetWidth * scale;
      var h = yes.offsetHeight * scale;
      var cx = yes.offsetLeft + yes.offsetWidth / 2;
      var cy = yes.offsetTop + yes.offsetHeight / 2;
      return { left: cx - w / 2, right: cx + w / 2, top: cy - h / 2, bottom: cy + h / 2 };
    }

    // Chọn ngẫu nhiên một chỗ cho nút "Không" sao cho không đè lên nút "Có"
    function freeSpot(maxX, maxY) {
      var box = yesBox();
      var gap = 12;
      var best = null;
      var bestGap = -Infinity;
      for (var i = 0; i < 40; i++) {
        var x = App.random(0, maxX);
        var y = App.random(0, maxY);
        var dx = Math.max(box.left - (x + no.offsetWidth), x - box.right);
        var dy = Math.max(box.top - (y + no.offsetHeight), y - box.bottom);
        var distance = Math.max(dx, dy);
        if (distance >= gap) return { x: x, y: y };
        if (distance > bestGap) {
          bestGap = distance;
          best = { x: x, y: y };
        }
      }
      return best;
    }

    no.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "mouse") runAway();
    });
    no.addEventListener("touchstart", runAway, { passive: false });
    no.addEventListener("click", runAway);

    yes.addEventListener("click", function () {
      var rect = yes.getBoundingClientRect();
      App.hearts.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
      area.hidden = true;
      answer.hidden = false;
      App.fireworks.finale(12);
    });
  };
})(window.App);
