(function (App) {
  App.initIntro = function (onOpen) {
    var intro = document.getElementById("intro");
    var envelope = document.getElementById("envelope");
    var opened = false;

    function open() {
      if (opened) return;
      opened = true;
      envelope.classList.add("is-open");
      onOpen();
      setTimeout(function () {
        intro.classList.add("is-hidden");
        document.body.classList.remove("is-locked");
      }, App.reducedMotion ? 200 : 1700);
      setTimeout(function () { intro.remove(); }, 2800);
    }

    envelope.addEventListener("click", open);
    envelope.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  };
})(window.App);
