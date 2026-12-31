window.App = window.App || {};

(function (App) {
  var DAY_MS = 24 * 60 * 60 * 1000;

  App.$ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  App.el = function (tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  App.get = function (obj, path) {
    return path.split(".").reduce(function (value, key) {
      return value == null ? value : value[key];
    }, obj);
  };

  App.pad = function (value) {
    return String(value).padStart(2, "0");
  };

  App.random = function (min, max) {
    return min + Math.random() * (max - min);
  };

  App.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  App.formatDate = function (date) {
    return App.pad(date.getDate()) + "." + App.pad(date.getMonth() + 1) + "." + date.getFullYear();
  };

  function addMonths(date, months) {
    var year = date.getFullYear();
    var month = date.getMonth() + months;
    var lastDay = new Date(year, month + 1, 0).getDate();
    return new Date(year, month, Math.min(date.getDate(), lastDay),
      date.getHours(), date.getMinutes(), date.getSeconds());
  }

  // Số tháng và số ngày lẻ tính theo lịch, ví dụ 01.06 -> 01.01 = 7 tháng 0 ngày
  App.monthsBetween = function (start, end) {
    var months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
    var anchor = addMonths(start, months);
    if (anchor > end) {
      months -= 1;
      anchor = addMonths(start, months);
    }
    return {
      months: Math.max(months, 0),
      days: Math.max(Math.floor((end - anchor) / DAY_MS), 0),
      nextAnniversary: addMonths(start, months + 1)
    };
  };

  App.DAY_MS = DAY_MS;

  // Tạo ảnh; nếu file chưa tồn tại thì gọi onMissing để ẩn khung ảnh
  App.image = function (src, alt, onMissing) {
    var img = new Image();
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = alt || "";
    img.addEventListener("error", function () {
      if (onMissing) onMissing(img);
    }, { once: true });
    img.src = src;
    return img;
  };

  // Khung ảnh "đang đợi" cho khoảnh khắc chưa có ảnh
  App.waitingPhoto = function (text) {
    var box = App.el("div", "photo-waiting");
    box.appendChild(App.el("span", "photo-waiting__heart", "\u2665"));
    box.appendChild(App.el("span", "photo-waiting__text", text));
    return box;
  };

  App.onVisible = function (node, callback, threshold) {
    if (!("IntersectionObserver" in window)) {
      callback(node);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        callback(entry.target);
      });
    }, { threshold: threshold == null ? 0.25 : threshold });
    observer.observe(node);
  };
})(window.App);
