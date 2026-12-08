/* =========================================================
   HK 使用说明书 — 动效层
   滚动入场 · 章节导航跟随 · 进度条 · 指针跟随 · 技能条
   ========================================================= */

(function () {
  "use strict";

  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealObserver = null;
  var spyObserver = null;
  var skillObserver = null;

  /* ---------- 入场 ---------- */
  function watchReveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
      );
    }
    nodes.forEach(function (n) {
      if (!n.classList.contains("is-in")) revealObserver.observe(n);
    });
  }

  /* ---------- 给静态块补入场 ---------- */
  function markStatic() {
    var heads = document.querySelectorAll(".section-head");
    Array.prototype.forEach.call(heads, function (head) {
      var kids = head.children;
      Array.prototype.forEach.call(kids, function (kid, i) {
        kid.classList.add("reveal");
        kid.style.setProperty("--d", i * 80 + "ms");
      });
    });

    var flagged = [
      ".hs-heading",
      ".tag-row",
      ".finale-heading",
      ".finale-lede",
      ".finale-tools",
      ".hero-positioning",
      ".hero-note"
    ];
    flagged.forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (n) {
        if (!n.classList.contains("reveal")) n.classList.add("reveal");
      });
    });
  }

  /* ---------- 技能条 ---------- */
  function watchSkills() {
    var bars = document.querySelectorAll(".skill-bar i");
    if (!bars.length) return;

    function fill(bar) {
      bar.style.width = bar.getAttribute("data-level") + "%";
    }

    if (reduce || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(bars, fill);
      return;
    }
    if (!skillObserver) {
      skillObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            fill(entry.target);
            skillObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
    }
    Array.prototype.forEach.call(bars, function (b) { skillObserver.observe(b); });
  }

  /* ---------- 顶栏与进度条 ---------- */
  function initScrollChrome() {
    var header = document.getElementById("siteHeader");
    var progress = document.getElementById("scrollProgress");
    var ticking = false;

    function update() {
      var y = window.pageYOffset;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle("is-stuck", y > 40);
      if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  /* ---------- 章节导航跟随 ---------- */
  function initRail() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".rail-item"));
    if (!items.length) return;

    var sections = items
      .map(function (item) {
        var id = item.getAttribute("data-target");
        var node = document.getElementById(id);
        return node ? { item: item, node: node } : null;
      })
      .filter(Boolean);

    function setActive(id) {
      items.forEach(function (i) {
        i.classList.toggle("is-active", i.getAttribute("data-target") === id);
      });
    }

    if ("IntersectionObserver" in window) {
      if (spyObserver) spyObserver.disconnect();
      spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach(function (s) { spyObserver.observe(s.node); });
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        setActive(item.getAttribute("data-target"));
      });
    });
  }

  /* ---------- 指针跟随 ---------- */
  function initCursor() {
    if (reduce) return;
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

    var cursor = document.getElementById("cursor");
    if (!cursor) return;

    var target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    var pos = { x: target.x, y: target.y };
    var running = false;

    function loop() {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      cursor.style.transform = "translate3d(" + pos.x + "px," + pos.y + "px,0)";
      if (Math.abs(target.x - pos.x) > 0.3 || Math.abs(target.y - pos.y) > 0.3) {
        window.requestAnimationFrame(loop);
      } else {
        running = false;
      }
    }

    function kick() {
      if (running) return;
      running = true;
      window.requestAnimationFrame(loop);
    }

    document.addEventListener(
      "mousemove",
      function (e) {
        target.x = e.clientX;
        target.y = e.clientY;
        cursor.classList.add("is-on");
        document.body.classList.add("cursor-ready");
        kick();
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", function () {
      cursor.classList.remove("is-on");
    });

    var hoverables = "a, button, .hs-card, .prod-card, .prod-rail";
    document.addEventListener(
      "mouseover",
      function (e) {
        if (e.target.closest && e.target.closest(hoverables)) cursor.classList.add("is-hover");
      },
      { passive: true }
    );
    document.addEventListener(
      "mouseout",
      function (e) {
        if (e.target.closest && e.target.closest(hoverables)) cursor.classList.remove("is-hover");
      },
      { passive: true }
    );
  }

  /* ---------- 首屏轻微视差 ---------- */
  function initHeroParallax() {
    if (reduce) return;
    var fluid = document.getElementById("heroFluid");
    var hero = document.getElementById("hero");
    if (!fluid || !hero) return;

    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var y = window.pageYOffset;
          if (y < window.innerHeight) {
            fluid.style.transform = "translate3d(0," + y * 0.16 + "px,0)";
            fluid.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.9)));
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ---------- 对外接口 ---------- */
  window.Motion = {
    init: function () {
      markStatic();
      watchReveals();
      watchSkills();
      initScrollChrome();
      initRail();
      initCursor();
      initHeroParallax();
    },
    refresh: function () {
      markStatic();
      watchReveals();
      watchSkills();
      initRail();
    },
  };
})();
