(function (App) {
  App.initJourney = function (config) {
    var list = document.getElementById("timeline");

    config.journey.forEach(function (item) {
      var li = App.el("li", "timeline__item");
      li.setAttribute("data-reveal", "");
      li.appendChild(App.el("span", "timeline__dot", "\u2665"));

      var card = App.el("div", "timeline__card");
      if (item.photo) {
        card.appendChild(App.image(item.photo, item.title, function (img) {
          if (item.waiting) img.replaceWith(App.waitingPhoto(item.waiting));
          else img.remove();
        }));
      }

      var body = App.el("div", "timeline__body");
      body.appendChild(App.el("span", "timeline__date", item.date));
      body.appendChild(App.el("h3", "timeline__title", item.title));
      body.appendChild(App.el("p", "timeline__text", item.text));
      card.appendChild(body);

      li.appendChild(card);
      list.appendChild(li);
    });
  };
})(window.App);
