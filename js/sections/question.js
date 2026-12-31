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

      var maxX = Math.max(area.clientWidth - no.offsetWidth, 0);
      var maxY = Math.max(area.clientHeight - no.offsetHeight, 0);
      no.classList.add("is-running");
      no.style.left = App.random(0, maxX) + "px";
      no.style.top = App.random(0, maxY) + "px";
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
