/* Premium Home Care — interactions */
(function () {
  "use strict";

  var d = document;
  var nav = d.getElementById("nav");
  var burger = d.getElementById("burger");
  var links = d.getElementById("navLinks");
  var bar = d.getElementById("progress");

  /* sticky header state + reading progress */
  var onScroll = function () {
    var y = window.scrollY || d.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-stuck", y > 8);
    if (bar) {
      var h = d.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* reveal on scroll */
  var reveal = [].slice.call(d.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    reveal.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 55 + "ms";
      io.observe(el);
    });
  } else {
    reveal.forEach(function (el) { el.classList.add("in"); });
  }

  /* service filter */
  var chips = [].slice.call(d.querySelectorAll(".chip[data-filter]"));
  var cards = [].slice.call(d.querySelectorAll(".svc"));
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("is-on", c === chip); });
      cards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("is-in");
        if (show) { void card.offsetWidth; card.classList.add("is-in"); }
      });
    });
  });

  /* stat counters */
  var nums = [].slice.call(d.querySelectorAll("[data-count]"));
  var runCount = function (el) {
    var raw = el.getAttribute("data-count");
    if (!/^\d{1,2}$/.test(raw)) return;
    var target = parseInt(raw, 10), start = 0, t0 = null, dur = 1100;
    var step = function (ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      el.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); io2.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io2.observe(n); });
  }

  /* one FAQ open at a time */
  var faqs = [].slice.call(d.querySelectorAll(".faq__i"));
  faqs.forEach(function (f) {
    f.addEventListener("toggle", function () {
      if (f.open) faqs.forEach(function (o) { if (o !== f) o.open = false; });
    });
  });

  /* year */
  var y = d.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
