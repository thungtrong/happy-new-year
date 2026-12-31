(function (App) {
  var CHAR_DELAY = 32;
  var PAUSES = { ",": 220, ".": 420, "!": 420, "?": 420 };

  App.initLetter = function (config) {
    var paper = document.getElementById("paper");
    var body = document.getElementById("letter-body");
    var paragraphs = config.letter.paragraphs.map(function () {
      return body.appendChild(App.el("p"));
    });
    var finished = false;
    var timer = null;

    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      paragraphs.forEach(function (p, i) {
        p.textContent = config.letter.paragraphs[i];
        p.classList.remove("is-typing");
      });
      paper.classList.add("is-done");
    }

    function type(index, position) {
      if (finished) return;
      if (index >= paragraphs.length) {
        finish();
        return;
      }
      var text = config.letter.paragraphs[index];
      var p = paragraphs[index];
      p.classList.add("is-typing");
      if (position > text.length) {
        p.classList.remove("is-typing");
        timer = setTimeout(function () { type(index + 1, 0); }, 500);
        return;
      }
      p.textContent = text.slice(0, position);
      var delay = PAUSES[text.charAt(position - 1)] || CHAR_DELAY;
      timer = setTimeout(function () { type(index, position + 1); }, delay);
    }

    paper.addEventListener("click", finish);

    if (App.reducedMotion) {
      finish();
      return;
    }
    App.onVisible(paper, function () {
      setTimeout(function () { type(0, 0); }, 600);
    }, 0.4);
  };
})(window.App);
