(function (App) {
  App.initPromises = function (config) {
    var container = document.getElementById("promise-cards");

    config.promises.forEach(function (text, index) {
      var card = App.el("button", "promise");
      card.type = "button";
      card.setAttribute("data-reveal", "");
      card.setAttribute("aria-label", "Lời hứa số " + (index + 1));

      var inner = App.el("span", "promise__inner");
      var front = App.el("span", "promise__face promise__front");
      front.appendChild(App.el("b", null, "\u2665"));
      front.appendChild(App.el("span", null, "Lời hứa số " + (index + 1)));
      inner.appendChild(front);
      inner.appendChild(App.el("span", "promise__face promise__back", text));
      card.appendChild(inner);

      card.addEventListener("click", function () {
        var flipped = card.classList.toggle("is-flipped");
        if (flipped) {
          var rect = card.getBoundingClientRect();
          App.hearts.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        }
      });
      container.appendChild(card);
    });
  };
})(window.App);
