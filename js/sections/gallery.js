(function (App) {
  App.initGallery = function (config) {
    var section = document.getElementById("moments");
    var grid = document.getElementById("gallery");
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var items = [];
    var current = 0;
    var touchStartX = null;

    function hideIfEmpty() {
      section.hidden = grid.childElementCount === 0;
    }

    function show(index) {
      current = (index + items.length) % items.length;
      lightboxImg.src = items[current].src;
      lightboxImg.alt = items[current].caption || "";
      lightboxCaption.textContent = items[current].caption || "";
    }

    function open(photo) {
      show(items.indexOf(photo));
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    config.photos.forEach(function (photo, index) {
      var card = App.el("button", "polaroid");
      card.type = "button";
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--tilt", (index % 2 ? 1 : -1) * App.random(1.5, 4) + "deg");
      card.appendChild(App.image(photo.src, photo.caption, function (img) {
        items.splice(items.indexOf(photo), 1);
        if (photo.waiting) {
          img.replaceWith(App.waitingPhoto(photo.waiting));
          return;
        }
        card.remove();
        hideIfEmpty();
      }));
      card.appendChild(App.el("span", "polaroid__caption", photo.caption));
      card.addEventListener("click", function () {
        if (items.indexOf(photo) >= 0) open(photo);
      });
      items.push(photo);
      grid.appendChild(card);
    });
    hideIfEmpty();

    lightbox.addEventListener("click", function (event) {
      var action = event.target.getAttribute("data-action");
      if (action === "prev") show(current - 1);
      else if (action === "next") show(current + 1);
      else if (action === "close" || event.target === lightbox) close();
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });

    lightbox.addEventListener("touchstart", function (event) {
      touchStartX = event.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (event) {
      if (touchStartX == null) return;
      var dx = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      touchStartX = null;
    });
  };
})(window.App);
