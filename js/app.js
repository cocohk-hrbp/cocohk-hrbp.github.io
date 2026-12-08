/* =========================================================
   HK 使用说明书 — 渲染层
   所有内容从 AppData 读取，这里只负责拼装与交互
   ========================================================= */

(function () {
  "use strict";

  var D = typeof AppData !== "undefined" ? AppData : window.AppData;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- 工具 ---------- */
  function get(path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, D);
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  var arrowSvg =
    '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">' +
    '<path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" stroke-width="1.1"/></svg>';

  /* ---------- 文本绑定 ---------- */
  function bindText() {
    $$("[data-bind]").forEach(function (node) {
      var value = get(node.getAttribute("data-bind"));
      if (typeof value === "string" && value) node.textContent = value;
    });
    document.title = D.user.name + "｜" + D.user.role;
  }

  /* ---------- 首屏标题与入口 ---------- */
  function renderHero() {
    var title = $("#heroTitle");
    if (title && D.hero.title) {
      title.innerHTML = D.hero.title
        .map(function (line) {
          return '<span class="line"><span>' + esc(line) + "</span></span>";
        })
        .join("");
      var last = title.querySelector(".line:last-child");
      if (last) last.classList.add("is-accent");
    }

    var actions = $("#heroActions");
    if (actions && D.hero.actions) {
      D.hero.actions.forEach(function (a) {
        var btn = el("a", "hero-btn " + (a.style === "solid" ? "hero-btn--solid" : "hero-btn--outline"), esc(a.label));
        btn.href = a.href;
        actions.appendChild(btn);
      });
    }
  }

  /* ---------- 01 关于我 ---------- */
  /* 段内关键数据加重：中文正文里的数字本身就是视觉锚点 */
  function highlightNumbers(html) {
    // 先把「X → Y」这类区间包成不可拆行的一体，避免箭头落到行首
    html = html.replace(
      /(\d+(?:\.\d+)?\s*(?:年\+?|人\+?|亿|个|条|倍|%))\s*→\s*(\d+(?:\.\d+)?\s*(?:年\+?|人\+?|亿|个|条|倍|%))/g,
      '<span class="nb">$1 → $2</span>'
    );
    return html.replace(
      /(\d+(?:\.\d+)?\s*(?:年\+?|人\+?|亿|个|条|倍|%))/g,
      "<strong>$1</strong>"
    );
  }

  function renderAbout() {
    var wrap = $("#pathCards");
    if (!wrap) return;

    D.about.paths.forEach(function (p, i) {
      var card = el("article", "path-card path-card--" + (p.tone || "light") + " reveal");
      card.style.setProperty("--d", i * 110 + "ms");

      var descHtml =
        p.lines && p.lines.length
          ? '<ul class="path-list">' +
            p.lines
              .map(function (line) {
                return "<li>" + highlightNumbers(esc(line)) + "</li>";
              })
              .join("") +
            "</ul>"
          : '<p class="path-desc">' + highlightNumbers(esc(p.desc)) + "</p>";

      card.innerHTML =
        '<p class="path-kicker">' + esc(p.index) + " · " + esc(p.kicker) + "</p>" +
        '<div class="path-main">' +
          '<div class="path-copy">' +
            '<h3 class="path-title">' +
              p.title.map(function (line) { return esc(line); }).join("<br>") +
            "</h3>" +
            descHtml +
            '<ul class="path-tags">' +
              p.tags
                .map(function (t) {
                  return '<li><a href="' + esc(t.href) + '">' + esc(t.label) + "</a></li>";
                })
                .join("") +
            "</ul>" +
          "</div>" +
        "</div>" +
        '<a class="path-link" href="' + esc(p.link.href) + '">' +
          esc(p.link.label) + '<span class="arrow">↘</span>' +
        "</a>";

      wrap.appendChild(card);
      bindPathFocus(wrap, card, p.tone === "dark" ? "work" : "life");
    });
  }

  /* 悬停/聚焦哪一张卡，网格列宽就朝那一侧倾斜 */
  function bindPathFocus(wrap, card, key) {
    function on() { wrap.setAttribute("data-focus", key); }
    function off() {
      if (wrap.getAttribute("data-focus") === key) wrap.removeAttribute("data-focus");
    }
    card.addEventListener("pointerenter", on);
    card.addEventListener("pointerleave", off);
    card.addEventListener("focusin", on);
    card.addEventListener("focusout", off);
  }

  /* ---------- 02 AI 产品 ---------- */
  function prepareShot(card) {
    var shot = card.querySelector(".prod-shot");
    var img = shot && shot.querySelector("img");
    if (!img) return;
    var on = function () { shot.classList.add("has-img"); };
    var off = function () { shot.classList.remove("has-img"); };
    if (img.complete && img.naturalWidth) on();
    img.addEventListener("load", on);
    img.addEventListener("error", off);
  }

  function renderProducts() {
    var data = D.products;
    var track = $("#prodTrack");
    if (!data || !track) return;

    var titleEl = $("#prodTitle");
    if (titleEl) {
      titleEl.innerHTML = data.heading
        .map(function (line) { return "<span>" + esc(line) + "</span>"; })
        .join("");
    }

    var cards = [];
    data.items.forEach(function (p, i) {
      var card = el("article", "prod-card reveal");
      card.style.setProperty("--d", i * 90 + "ms");
      card.innerHTML =
        '<span class="prod-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
        '<div class="prod-shot">' +
          (p.image
            ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' 界面截图" loading="lazy" draggable="false">'
            : "") +
          '<div class="ph" aria-hidden="true">' +
            '<div class="ph-bar"><span></span><span></span><span></span></div>' +
            '<div class="ph-body">' +
              '<p class="ph-stack">' + esc(p.stack) + "</p>" +
              '<p class="ph-hint">界面截图待补</p>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="prod-meta">' +
          '<span class="prod-index">' + esc(p.index) + "</span>" +
          '<h3 class="prod-name">' + esc(p.title) + "</h3>" +
          '<p class="prod-desc">' + esc(p.desc) + "</p>" +
          (p.portfolio
            ? '<a class="prod-pdf" href="' + esc(p.portfolio) + '"' +
                (p.portfolio.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ">" +
                esc(p.portfolioLabel || "查看完整界面") +
                '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>' +
              "</a>"
            : p.pdf
            ? '<a class="prod-pdf" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">' +
                '查看作品集 PDF' +
                '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>' +
              "</a>"
            : "") +
        "</div>";

      prepareShot(card);
      track.appendChild(card);
      cards.push(card);
    });

    bindProductRail(cards);
  }

  /* 无限循环轨：三套卡片 / 位移驱动 / 自动播放 · 触碰暂停 */
  function bindProductRail(cards) {
    var rail = $("#prodRail");
    var track = $("#prodTrack");
    var hint = $("#prodHint");
    var hintText = $("#prodHintText");
    var countEl = $("#prodCount");
    var prevBtn = $("#prodPrev");
    var nextBtn = $("#prodNext");
    if (!rail || !track || !cards.length) return;

    var N = cards.length;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var narrow = window.matchMedia("(max-width: 720px)");
    var AUTO_MS = 3600; /* 每张停留 */
    var TWEEN_MS = 900; /* 切换时长 */
    var RESUME_MS = 900; /* 指针离开后多久续播 */

    /* 复制若干套：位移每越过一套就无感回卷，形成无限循环
       宽屏需要更多套，左右两侧才不会露白 */
    var gap0 = parseFloat(getComputedStyle(track).columnGap) || 24;
    var estSet = (cards[0].getBoundingClientRect().width + gap0) * N || 1;
    var copies = Math.max(2, Math.ceil((rail.clientWidth + estSet) / estSet));
    var totalSets = copies + 1;
    for (var pass = 0; pass < copies; pass++) {
      cards.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.classList.add("is-clone");
        clone.setAttribute("aria-hidden", "true");
        clone.removeAttribute("tabindex");
        track.appendChild(clone);
        prepareShot(clone);
      });
    }
    var all = $$(".prod-card", track);

    var cardW = 0, step = 1, setW = 0, padLeft = 0, baseSets = 1;
    var offset = 0, target = 0, rafId = 0, timer = 0;
    var hover = false, focus = false, inView = false;
    var activeNode = null;
    var pointer = null;
    var suppressClick = false;

    function marquee() {
      return !reduce.matches && !narrow.matches && all.length === N * totalSets;
    }

    function measure() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 24;
      cardW = all[0].getBoundingClientRect().width;
      step = cardW + gap || 1;
      setW = step * N;
      padLeft = Math.max(rail.clientWidth / 2 - cardW / 2, 16);
      /* 极宽屏时 padLeft 会超过一套宽度，需要多留几套在左侧 */
      baseSets = Math.max(1, Math.ceil(padLeft / setW));
    }

    function apply() {
      if (!marquee()) return;
      track.style.transform =
        "translate3d(" + (padLeft - baseSets * setW - offset).toFixed(2) + "px,0,0)";
    }

    function update() {
      var pos = Math.round(offset / step);
      var node = all[baseSets * N + pos] || all[baseSets * N];
      if (node !== activeNode) {
        if (activeNode) activeNode.classList.remove("is-active");
        activeNode = node;
        if (node) node.classList.add("is-active");
      }
      /* 计数器：让「在流动」这件事随时可见 */
      if (countEl) {
        var cur = ((pos % N) + N) % N + 1;
        var txt = (cur < 10 ? "0" : "") + cur + " / " + (N < 10 ? "0" : "") + N;
        if (countEl.textContent !== txt) countEl.textContent = txt;
      }
    }

    function wrap() {
      if (!setW) return;
      offset = ((offset % setW) + setW) % setW;
      target = offset;
    }

    function finish(to) {
      offset = target = to;
      wrap();
      apply();
      update();
      schedule(RESUME_MS);
    }

    function tween(to, dur) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      var from = offset;
      var delta = to - from;
      var d = dur == null ? TWEEN_MS : dur;
      if (!delta || reduce.matches || d <= 0) { finish(to); return; }
      var t0 = 0;
      function frame(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / d);
        var e = 1 - Math.pow(1 - p, 4);
        offset = from + delta * e;
        apply();
        update();
        if (p < 1) {
          rafId = requestAnimationFrame(frame);
        } else {
          rafId = 0;
          finish(to);
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    function autoOn() {
      return marquee() && inView && !hover && !focus && !document.hidden;
    }

    function setHint() {
      var paused = !autoOn();
      if (hint) hint.classList.toggle("is-paused", paused);
      if (hintText) {
        var msg = paused
          ? "已暂停 · 移开鼠标即可继续"
          : "自动循环 · 悬停暂停 · 可拖动 / 横滑或用方向键查看";
        if (hintText.textContent !== msg) hintText.textContent = msg;
      }
    }

    function stopAuto() {
      if (timer) { clearTimeout(timer); timer = 0; }
      setHint();
    }

    function schedule(ms) {
      if (timer) { clearTimeout(timer); timer = 0; }
      if (!autoOn()) { setHint(); return; }
      timer = setTimeout(function () { timer = 0; advance(1); }, ms == null ? AUTO_MS : ms);
      setHint();
    }

    function advance(dir) {
      target = Math.round(target / step) * step + dir * step;
      tween(target);
    }

    /* 原生横滑模式（减弱动效 / 窄屏）下的翻页 */
    function nudge(dir) {
      if (marquee()) {
        stopAuto();
        advance(dir);
        return;
      }
      if (!step) return;
      rail.scrollBy({
        left: dir * step,
        behavior: reduce.matches ? "auto" : "smooth"
      });
    }

    /* ---- 控件 ---- */
    if (prevBtn) prevBtn.addEventListener("click", function () { nudge(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { nudge(1); });

    /* 只有指针真的移到轨道上才暂停：页面滚动经过、打开时指针恰好停在中央都不算 */
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var r = rail.getBoundingClientRect();
      var inside =
        e.clientX >= r.left && e.clientX <= r.right &&
        e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside === hover) return;
      hover = inside;
      if (inside) stopAuto();
      else schedule(RESUME_MS);
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      if (!hover) return;
      hover = false;
      schedule(RESUME_MS);
    });

    rail.addEventListener("focusin", function () { focus = true; stopAuto(); });
    rail.addEventListener("focusout", function () { focus = false; schedule(RESUME_MS); });

    rail.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { nudge(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { nudge(-1); e.preventDefault(); }
    });

    /* ---- 拖动 / 滑动 ---- */
    rail.addEventListener("pointerdown", function (e) {
      if (!marquee() || (e.button != null && e.button !== 0)) return;
      stopAuto();
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      pointer = { x: e.clientX, y: e.clientY, from: offset, id: e.pointerId, locked: false, moved: false };
      suppressClick = false;
      if (rail.setPointerCapture) {
        try { rail.setPointerCapture(e.pointerId); } catch (err) { /* 忽略无效指针 */ }
      }
    });

    window.addEventListener("pointermove", function (e) {
      if (!pointer || e.pointerId !== pointer.id) return;
      var dx = e.clientX - pointer.x;
      var dy = e.clientY - pointer.y;
      if (!pointer.locked) {
        if (Math.abs(dx) < 5) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.2) { pointer = null; return; }
        pointer.locked = true;
        pointer.moved = true;
        suppressClick = true;
        rail.classList.add("is-drag");
      }
      var next = pointer.from - dx;
      offset = ((next % setW) + setW) % setW;
      apply();
      update();
    }, { passive: true });

    function endDrag() {
      if (!pointer) return;
      var touched = pointer.moved;
      pointer = null;
      rail.classList.remove("is-drag");
      if (!marquee()) return;
      if (touched) {
        target = Math.round(offset / step) * step;
        tween(target, 560);
      } else {
        schedule(RESUME_MS);
      }
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    /* ---- 触控板双指横滑 / 鼠标横向滚轮 ---- */
    var wheelEnd = 0;
    rail.addEventListener("wheel", function (e) {
      if (!marquee()) return; /* 非循环模式交给原生横向滚动 */
      var dx = e.deltaX || 0;
      var dy = e.deltaY || 0;
      /* 只接管「以水平为主」的手势；垂直滚动仍交给页面 */
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 2) return;
      e.preventDefault();
      stopAuto();
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      var d = e.deltaMode === 1 ? dx * 16 : dx; /* 行模式换算成像素 */
      offset = ((offset - d) % setW + setW) % setW;
      apply();
      update();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(function () {
        target = Math.round(offset / step) * step;
        tween(target, 420);
        schedule(RESUME_MS + 900); /* 滑完多停一会，别马上自动跑走 */
      }, 160);
    }, { passive: false });

    /* 点侧边卡片，把它请到中间 */
    track.addEventListener("click", function (e) {
      if (suppressClick) { suppressClick = false; return; }
      if (!marquee()) return;
      var card = e.target.closest ? e.target.closest(".prod-card") : null;
      if (!card) return;
      var i = all.indexOf(card);
      if (i < 0) return;
      var d = (i - baseSets * N) * step - offset;
      d = ((d % setW) + setW) % setW;
      if (d > setW / 2) d -= setW;
      if (Math.abs(d) < 1) return;
      stopAuto();
      target = offset + d;
      tween(target);
    });

    /* ---- 何时播、何时停 ---- */
    function refresh() {
      var on = marquee();
      rail.classList.toggle("is-marquee", on);
      track.classList.toggle("is-marquee", on);
      if (!on) {
        stopAuto();
        track.style.transform = "";
        all.forEach(function (c) { c.classList.remove("is-active"); });
        activeNode = null;
        measure();
        return;
      }
      measure();
      offset = target = Math.round(offset / step) * step;
      wrap();
      apply();
      update();
      schedule(RESUME_MS);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) schedule(800);
        else stopAuto();
      }, { threshold: 0.16 }).observe(rail);
    } else {
      inView = true;
      schedule(800);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAuto();
      else schedule(800);
    });

    var rzTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(rzTimer);
      rzTimer = setTimeout(refresh, 160);
    });
    if (narrow.addEventListener) narrow.addEventListener("change", refresh);
    if (reduce.addEventListener) reduce.addEventListener("change", refresh);

    /* ---- 起手 ---- */
    if (marquee()) {
      rail.classList.add("is-marquee");
      track.classList.add("is-marquee");
      measure();
      offset = target = 0;
      apply();
      update();
    } else {
      measure();
    }
    setHint();

    /* 自愈：任何一次事件丢失（焦点切走、指针状态没更新、标签页恢复）
       都不该让轨道永久停住 —— 每秒体检一次，该播没播就重新起播 */
    var watchdog = setInterval(function () {
      if (!marquee()) return;
      if (!autoOn()) return;
      if (timer || rafId) return;
      schedule(AUTO_MS);
    }, 1200);
    window.addEventListener("pagehide", function () { clearInterval(watchdog); });
  }

  /* ---------- 02B 公司内训平台 · 精读作品集 ---------- */
  function renderPortfolio(data, prefix, demoLabel) {
    if (!data) return;

    var eyebrow = $("#" + prefix + "Eyebrow");
    var title = $("#" + prefix + "Title");
    var note = $("#" + prefix + "Note");
    if (eyebrow) eyebrow.textContent = data.eyebrow;
    if (title) {
      title.innerHTML = (data.heading || []).map(function (line, i) {
        return i === (data.heading.length - 1)
          ? "<span>" + esc(line) + "</span>"
          : esc(line) + "<br>";
      }).join("");
    }
    if (note) {
      note.innerHTML = "<b>" + esc(data.noteStrong) + "</b><br>" + esc(data.note);
    }

    /* 自动化流程亮点条（仅配置了 automation 的区块渲染） */
    var auto = $("#" + prefix + "Automation");
    if (auto && data.automation) {
      var a = data.automation;
      var statsHtml = (a.stats || []).map(function (s) {
        return '<div class="tp-auto-stat"><b>' + esc(s.n) + "</b><span>" + esc(s.label) + "</span></div>";
      }).join("");
      var flowsHtml = (a.flows || []).map(function (f) {
        return "<li>" + esc(f) + "</li>";
      }).join("");
      auto.innerHTML =
        '<div class="tp-auto-main">' +
          '<div class="tp-auto-figure"><b>' + esc(a.figure) + "</b><span>" + esc(a.unit) + "</span></div>" +
          '<div class="tp-auto-copy"><h3>' + esc(a.title) + "</h3><p>" + esc(a.desc) + "</p></div>" +
        "</div>" +
        '<div class="tp-auto-stats">' + statsHtml + "</div>" +
        '<div class="tp-auto-flows"><span class="tp-auto-flows-label"> Duty · 代表流程</span><ul>' + flowsHtml + "</ul></div>" +
        (a.note ? '<p class="tp-auto-note">' + esc(a.note) + "</p>" : "");
      auto.classList.add("is-ready");
    }

    /* 右侧三栏说明 */
    var story = $("#" + prefix + "Story");
    if (story) {
      (data.story || []).forEach(function (s) {
        var block = el("section", "tp-story-block");
        if (s.demo) block.classList.add("has-demo");
        var html =
          '<span class="tp-step-n">' + esc(s.n) + "</span>" +
          '<div class="tp-step-body"><h3>' + esc(s.title) + "</h3>";
        if (s.bodyHtml) html += "<p>" + s.bodyHtml + "</p>";
        else if (s.body) html += "<p>" + esc(s.body) + "</p>";
        if (s.roles && s.roles.length) {
          html += '<div class="tp-roles">' + s.roles.map(function (r) {
            return "<span>" + esc(r) + "</span>";
          }).join("") + "</div>";
        }
        if (s.demo) {
          html +=
            '<a class="tp-demo" href="' + esc(s.demo) + '" target="_blank" rel="noopener">' +
            "<span>" + esc(demoLabel) + "</span>" +
            '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>' +
            "</a>";
          if (s.demoNote) html += '<p class="tp-demo-note">' + esc(s.demoNote) + "</p>";
        }
        html += "</div>";
        block.innerHTML = html;
        story.appendChild(block);
      });
    }

    /* 左侧图集 + 放大镜 */
    var shots = data.shots || [];
    if (!shots.length) return;
    var viewer = $("#" + prefix + "Viewer");
    var img = $("#" + prefix + "MainShot");
    var lens = $("#" + prefix + "Lens");
    var labelEl = $("#" + prefix + "ViewerLabel");
    var help = $("#" + prefix + "ViewerHelp");
    var thumbsWrap = $("#" + prefix + "Thumbs");
    var focusWrap = $("#" + prefix + "FocusRow");
    var current = 0;
    var pinned = false;
    /* 放大镜默认停靠左下角，不遮挡画面中心内容 */
    var DEFAULT_FOCUS = { x: 0.22, y: 0.84 };
    var lastPoint = { x: DEFAULT_FOCUS.x, y: DEFAULT_FOCUS.y };
    var lensSize = 156;
    var zoom = 2.25;

    thumbsWrap.innerHTML = shots.map(function (s, i) {
      return '<button class="tp-thumb' + (i === 0 ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (i === 0) + '" data-index="' + i + '">' +
        '<img src="' + esc(s.src) + '" alt="' + esc(s.label) + '缩略图" draggable="false">' +
        '<span class="tp-thumb-t"><span>' + esc(s.label) + "</span><em>0" + (i + 1) + "</em></span>" +
        "</button>";
    }).join("");
    focusWrap.innerHTML =
      '<span class="tp-focus-label">FOCUS</span>' +
      shots.map(function (s, i) {
        return '<button class="tp-focus-chip' + (i === 0 ? " is-active" : "") + '" type="button" data-index="' + i + '">' + esc(s.focus || s.label) + "</button>";
      }).join("");

    var thumbs = Array.prototype.slice.call(thumbsWrap.querySelectorAll(".tp-thumb"));
    var chips = Array.prototype.slice.call(focusWrap.querySelectorAll(".tp-focus-chip"));

    /* 图片以 object-fit: contain 放进展示框时上下（或左右）会有留白，
       放大镜必须按「实际画面」而非元素框计算，否则放大会被拉伸、位置也会偏 */
    function contentBox() {
      var rect = img.getBoundingClientRect();
      var nw = img.naturalWidth || 0, nh = img.naturalHeight || 0;
      if (!rect.width || !rect.height) return null;
      if (!nw || !nh) return { x: 0, y: 0, w: rect.width, h: rect.height, rect: rect };
      var scale = Math.min(rect.width / nw, rect.height / nh);
      var w = nw * scale, h = nh * scale;
      return { x: (rect.width - w) / 2, y: (rect.height - h) / 2, w: w, h: h, rect: rect };
    }

    function placeLens(nx, ny, show) {
      var box = contentBox();
      if (!box) return;
      var rect = box.rect;
      var dx = Math.max(0, Math.min(1, nx)) * box.w;
      var dy = Math.max(0, Math.min(1, ny)) * box.h;
      var x = box.x + dx;
      var y = box.y + dy;
      var left = Math.max(4, Math.min(rect.width - lensSize - 4, x - lensSize / 2));
      var top = Math.max(4, Math.min(rect.height - lensSize - 4, y - lensSize / 2));
      lens.style.left = left + "px";
      lens.style.top = top + "px";
      lens.style.backgroundImage = 'url("' + img.getAttribute("src") + '")';
      lens.style.backgroundSize = (box.w * zoom) + "px " + (box.h * zoom) + "px";
      lens.style.backgroundPosition = (-(dx * zoom - lensSize / 2)) + "px " + (-(dy * zoom - lensSize / 2)) + "px";
      if (show) lens.classList.add("is-visible");
    }

    function pointFromEvent(e) {
      var box = contentBox();
      if (!box) return { x: 0.5, y: 0.5 };
      return {
        x: Math.max(0, Math.min(1, (e.clientX - box.rect.left - box.x) / box.w)),
        y: Math.max(0, Math.min(1, (e.clientY - box.rect.top - box.y) / box.h))
      };
    }

    function revealThumb(index, instant) {
      var t = thumbs[index];
      if (!t) return;
      var wrapRect = thumbsWrap.getBoundingClientRect();
      var tRect = t.getBoundingClientRect();
      var delta = (tRect.left + tRect.width / 2) - (wrapRect.left + wrapRect.width / 2);
      thumbsWrap.scrollTo({ left: thumbsWrap.scrollLeft + delta, behavior: instant ? "auto" : "smooth" });
    }

    function setShot(index, focus, instant) {
      current = index;
      var s = shots[index];
      img.src = s.src;
      img.alt = s.label + "界面";
      if (labelEl) labelEl.textContent = s.label;
      thumbs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === index);
        t.setAttribute("aria-selected", i === index ? "true" : "false");
      });
      chips.forEach(function (c, i) { c.classList.toggle("is-active", i === index); });
      revealThumb(index, instant);
      var f = focus || DEFAULT_FOCUS;
      lastPoint = f;
      img.onload = function () { placeLens(f.x, f.y, true); };
      if (img.complete && img.naturalWidth) placeLens(f.x, f.y, true);
    }

    thumbs.forEach(function (t) {
      t.addEventListener("click", function () { setShot(parseInt(t.dataset.index, 10)); });
    });
    chips.forEach(function (c) {
      c.addEventListener("click", function () { setShot(parseInt(c.dataset.index, 10)); });
    });

    /* 缩略图横向滑动：左右箭头 + 拖拽 */
    var prevBtn = $("#" + prefix + "ThumbPrev");
    var nextBtn = $("#" + prefix + "ThumbNext");
    function stepThumb(dir) {
      var step = thumbs[0] ? thumbs[0].getBoundingClientRect().width + 12 : 200;
      thumbsWrap.scrollBy({ left: dir * step, behavior: "smooth" });
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { stepThumb(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepThumb(1); });

    var drag = { active: false, startX: 0, startScroll: 0, moved: false };
    thumbsWrap.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag.active = true;
      drag.moved = false;
      drag.startX = e.clientX;
      drag.startScroll = thumbsWrap.scrollLeft;
    });
    thumbsWrap.addEventListener("pointermove", function (e) {
      if (!drag.active) return;
      var dx = e.clientX - drag.startX;
      if (Math.abs(dx) > 4) drag.moved = true;
      thumbsWrap.scrollLeft = drag.startScroll - dx;
    });
    function endDrag() { drag.active = false; }
    thumbsWrap.addEventListener("pointerup", endDrag);
    thumbsWrap.addEventListener("pointerleave", endDrag);
    thumbsWrap.addEventListener("pointercancel", endDrag);
    thumbsWrap.addEventListener("click", function (e) {
      if (drag.moved) { e.preventDefault(); e.stopPropagation(); drag.moved = false; }
    }, true);

    if (viewer) {
      viewer.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var p = pointFromEvent(e);
        lastPoint = p;
        placeLens(p.x, p.y, true);
      });
      viewer.addEventListener("pointerleave", function () {
        if (!pinned) lens.classList.remove("is-visible");
      });
      viewer.addEventListener("click", function (e) {
        if (e.pointerType === "touch" || !window.matchMedia("(hover: none)").matches) {
          var p = pointFromEvent(e);
          lastPoint = p;
          pinned = !pinned;
          placeLens(p.x, p.y, true);
          if (help) help.textContent = pinned ? "已固定 · 再点一次取消" : "移动鼠标放大 · 点击固定";
          if (!pinned) lens.classList.remove("is-visible");
        }
      });
    }
    document.addEventListener("keydown", function (e) {
      var rect = img.getBoundingClientRect();
      if (!rect.width || rect.top > window.innerHeight || rect.bottom < 0) return;
      if (e.key === "ArrowRight") { setShot((current + 1) % shots.length); }
      if (e.key === "ArrowLeft") { setShot((current - 1 + shots.length) % shots.length); }
      if (e.key === "Escape") { pinned = false; lens.classList.remove("is-visible"); if (help) help.textContent = "移动鼠标放大 · 点击固定"; }
    });
    window.addEventListener("resize", function () { placeLens(lastPoint.x, lastPoint.y, pinned); });

    setShot(0, DEFAULT_FOCUS, true);
  }

  function renderTrainingPortfolio() {
    renderPortfolio(D.trainingPortfolio, "tp", "打开内训平台");
  }

  function renderPerfPortfolio() {
    renderPortfolio(D.perfPortfolio, "pf", "打开演示版");
  }

  /* ---------- 04 工作之外 · 堆叠卡片 ---------- */
  function renderHobbyStack() {
    var title = $("#hsTitle");
    var list = $("#hobbyStackList");
    if (!list || !D.hobbyStack) return;

    var data = D.hobbyStack;
    if (title) {
      title.innerHTML = (data.heading || [])
        .map(function (line) { return "<span>" + esc(line) + "</span>"; })
        .join("");
    }

    list.innerHTML = data.cards
      .map(function (card, i) {
        var media = card.media || {};
        var visual;
        if (media.kind === "qr") {
          visual =
            '<figure class="hs-qr-set">' +
            '<img class="hs-qr-img" src="' + esc(media.src) +
            '" alt="' + esc(media.alt || media.label || "视频号二维码") +
            '" loading="lazy" decoding="async" />' +
            (media.caption ? "<figcaption>" + esc(media.caption) + "</figcaption>" : "") +
            "</figure>";
        } else if (media.kind === "image") {
          var imgs = media.images || [];
          var filled = imgs.filter(function (im) { return im && im.src; });
          if (filled.length === 1) {
            visual =
              '<figure class="hs-cert-set">' +
              '<img class="hs-cert-img hs-cert-img-1" src="' + esc(filled[0].src) +
              '" alt="' + esc(filled[0].alt || media.label || "证书") +
              '" loading="lazy" decoding="async" /></figure>';
          } else if (filled.length > 1) {
            var deck = filled.map(function (im, n) {
              return (
                '<button type="button" class="hs-deck-card" data-cert-card="' + n +
                '" aria-label="' + esc(im.label || im.alt || "证书") + '">' +
                '<img src="' + esc(im.src) + '" alt="' + esc(im.alt || media.label || "证书") +
                '" loading="lazy" decoding="async" />' +
                '<span class="hs-deck-cap">' + esc(im.label || "") + "</span>" +
                "</button>"
              );
            }).join("");
            var dots = filled.map(function (im, n) {
              return (
                '<button type="button" class="hs-deck-dot' + (n === 0 ? " is-active" : "") +
                '" data-cert-dot="' + n + '" aria-label="第' + (n + 1) + '张：' +
                esc(im.label || "证书") + '"></button>'
              );
            }).join("");
            var counter =
              '<div class="hs-deck-counter"><span class="hs-deck-cur">01</span>' +
              '<i>/</i><span>' + String(filled.length).padStart(2, "0") + "</span></div>";
            visual =
              '<div class="hs-deck" data-cert-deck>' +
              '<div class="hs-deck-stage">' + deck + "</div>" +
              '<div class="hs-deck-foot">' +
              '<div class="hs-deck-dots" role="tablist">' + dots + "</div>" +
              counter +
              "</div>" +
              "</div>";
          } else {
            visual =
              '<div class="hs-media-empty">' +
              '<span class="hs-image" aria-hidden="true"><i></i></span>' +
              "<span>证书位 · 待填充</span>" +
              "<small>" + esc(media.label || card.eyebrow) + "</small>" +
              "</div>";
          }
        } else if (media.src) {
          var poster = media.poster
            ? ' poster="' + esc(media.poster) + '"'
            : "";
          visual =
            '<video controls playsInline preload="metadata"' + poster +
            ' aria-label="' + esc(media.label || card.eyebrow) + '视频">' +
            '<source src="' + esc(media.src) + '" type="video/mp4" />' +
            "</video>";
        } else {
          visual =
            '<div class="hs-media-empty">' +
            '<span class="hs-play" aria-hidden="true"><i></i></span>' +
            "<span>视频位 · 待填充</span>" +
            "<small>" + esc(media.label || card.eyebrow) + "</small>" +
            "</div>";
        }

        var link = "";
        if (card.link && card.link.href) {
          link =
            '<a class="hs-link" href="' + esc(card.link.href) +
            '" target="_blank" rel="noopener">' + esc(card.link.label || "点击观看") +
            " " + arrowSvg + "</a>";
        }

        return (
          '<article class="hs-card ' + esc(card.tone) +
          '" data-hs-card="' + i + '" style="--stack-index:' + i +
          ';--stack-offset:' + i * 16 + 'px;--stack-progress:0">' +
          '<div class="hs-copy">' +
          '<span class="hs-index">' + esc(card.index) + "</span>" +
          "<p>" + esc(card.eyebrow) + "</p>" +
          "<h3>" + esc(card.title) + "</h3>" +
          '<div class="hs-desc"><strong>' + esc(card.description) + "</strong>" +
          (card.detail ? "<span>" + esc(card.detail) + "</span>" : "") + "</div>" +
          link +
          "</div>" +
          '<div class="hs-media">' + visual + "</div>" +
          "</article>"
        );
      })
      .join("");

    initCertGallery(list);
    initHobbyStackScroll();
  }

  function initCertGallery(list) {
    if (!list || list.dataset.certBound) return;
    list.dataset.certBound = "1";

    var decks = $$("[data-cert-deck]");
    decks.forEach(function (deck) {
      var cards = $$(".hs-deck-card", deck);
      var dots = $$(".hs-deck-dot", deck);
      var curEl = $(".hs-deck-cur", deck);
      var stage = $(".hs-deck-stage", deck);
      var count = cards.length;
      if (!count) return;
      var current = 0;
      var justDragged = false;

      function layout() {
        cards.forEach(function (card, i) {
          var diff = i - current;
          // 环形最短距离
          if (diff > count / 2) diff -= count;
          if (diff < -count / 2) diff += count;
          var abs = Math.abs(diff);
          card.style.setProperty("--d", diff);
          card.style.setProperty("--absd", abs);
          card.setAttribute("data-pos", abs > 1 ? "far" : diff === 0 ? "current" : diff < 0 ? "left" : "right");
          card.style.zIndex = String(100 - abs);
          card.classList.toggle("is-active", diff === 0);
        });
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === current);
          dot.setAttribute("aria-selected", i === current ? "true" : "false");
        });
        if (curEl) curEl.textContent = String(current + 1).padStart(2, "0");
      }

      function go(next) {
        current = ((next % count) + count) % count;
        layout();
      }

      function setDrag(dx) {
        deck.style.setProperty("--drag", dx + "px");
        deck.style.setProperty("--dragx", dx);
      }

      // 点击卡片：左→上一张，右→下一张，中间→无动作
      cards.forEach(function (card, i) {
        card.addEventListener("click", function () {
          if (justDragged || i === current) return;
          var diff = i - current;
          if (diff > count / 2) diff -= count;
          if (diff < -count / 2) diff += count;
          go(current + (diff < 0 ? -1 : 1));
        });
      });
      dots.forEach(function (dot, i) {
        dot.addEventListener("click", function () { go(i); });
      });

      // 直接左右拖拽：卡牌实时跟手，松手按位移翻页
      var startX = null, startY = null, dragDx = 0, pointerId = null;
      function endDrag() {
        if (startX === null) return;
        var dx = dragDx;
        startX = startY = null;
        pointerId = null;
        deck.classList.remove("is-dragging");
        setDrag(0);
        if (Math.abs(dx) > 36) {
          justDragged = true;
          go(current + (dx < 0 ? 1 : -1));
          window.setTimeout(function () { justDragged = false; }, 80);
        }
      }
      if (stage) {
        stage.addEventListener("pointerdown", function (e) {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startX = e.clientX;
          startY = e.clientY;
          dragDx = 0;
          pointerId = e.pointerId;
        });
        stage.addEventListener("pointermove", function (e) {
          if (startX === null || e.pointerId !== pointerId) return;
          var dx = e.clientX - startX;
          var dy = e.clientY - startY;
          if (!deck.classList.contains("is-dragging") && Math.abs(dx) < 5) return;
          if (Math.abs(dx) <= Math.abs(dy)) return; // 纵向手势交还页面滚动
          if (!deck.classList.contains("is-dragging")) {
            deck.classList.add("is-dragging");
            if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
          }
          dragDx = Math.max(-150, Math.min(150, dx));
          setDrag(dragDx);
        });
        stage.addEventListener("pointerup", endDrag);
        stage.addEventListener("pointercancel", endDrag);
        stage.addEventListener("lostpointercapture", endDrag);
        // 触控板双指横滑
        var wheelLock = false;
        stage.addEventListener("wheel", function (e) {
          if (Math.abs(e.deltaX) < 12 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5) return;
          e.preventDefault();
          if (wheelLock) return;
          wheelLock = true;
          go(current + (e.deltaX > 0 ? 1 : -1));
          window.setTimeout(function () { wheelLock = false; }, 450);
        }, { passive: false });
      }

      layout();
    });

    // 键盘翻阅（聚焦在证书区时）
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var deck = e.target.closest("[data-cert-deck]");
      if (!deck || !e.target.closest(".hs-deck")) return;
      var cards = $$(".hs-deck-card", deck);
      var cur = cards.findIndex(function (c) { return c.classList.contains("is-active"); });
      e.preventDefault();
      var focus = $$( ".hs-deck-card", deck)[((cur + (e.key === "ArrowRight" ? 1 : -1)) % cards.length + cards.length) % cards.length];
      if (focus) focus.click();
    });
  }

  function initHobbyStackScroll() {
    var cards = $$("[data-hs-card]");
    if (!cards.length || cards.length < 2) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var wide = window.matchMedia("(min-width: 821px)");
    var queued = false;

    function update() {
      queued = false;
      cards.forEach(function (card, i) {
        if (i === cards.length - 1 || reduce.matches || !wide.matches) {
          card.style.removeProperty("--stack-progress");
          return;
        }
        var nextTop = cards[i + 1].getBoundingClientRect().top;
        var anchor = Math.min(142, Math.max(88, window.innerHeight * 0.12)) + (i + 1) * 16;
        var span = Math.max(220, window.innerHeight * 0.42);
        var p = Math.max(0, Math.min(1, 1 - (nextTop - anchor) / span));
        card.style.setProperty("--stack-progress", p.toFixed(3));
      });
    }
    function request() {
      if (!queued) { queued = true; window.requestAnimationFrame(update); }
    }
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    if (reduce.addEventListener) reduce.addEventListener("change", request);
    if (wide.addEventListener) wide.addEventListener("change", request);
  }

  /* ---------- 06 履历 ---------- */
  function renderResume() {
    var tl = $("#timeline");
    D.resume.experience.forEach(function (job, i) {
      var item = el("div", "timeline-item reveal");
      item.style.setProperty("--d", i * 90 + "ms");
      item.innerHTML =
        '<span class="tl-date">' + esc(job.date) + "</span>" +
        '<h3 class="tl-title">' + esc(job.title) + "</h3>" +
        '<span class="tl-org">' + esc(job.org) + "</span>" +
        '<ul class="tl-bullets">' +
        job.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") +
        "</ul>";
      tl.appendChild(item);
    });

    var skills = $("#skillList");
    D.resume.skills.forEach(function (s) {
      var row = el("div", "skill-row");
      row.innerHTML =
        '<div class="skill-top"><span>' + esc(s.name) + "</span><em>" + esc(s.level) + "</em></div>" +
        '<div class="skill-bar"><i data-level="' + esc(s.level) + '"></i></div>';
      skills.appendChild(row);
    });

    var edu = $("#eduBlock");
    edu.innerHTML =
      "<h4>教育与认证</h4>" +
      D.resume.education
        .map(function (e) {
          return '<div class="edu-row">' + esc(e.school) + "<span>" + esc(e.degree) + " · " + esc(e.date) + "</span></div>";
        })
        .join("") +
      '<ul class="edu-list">' +
      D.resume.certifications.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
      "</ul>";
  }

  /* ---------- 05 联系 · 悬挂工卡 ---------- */
  function renderContact() {
    var card = $("#idCard");
    if (card) {
      var fc = D.finaleCard || {};
      var email = D.user.email || "";
      card.innerHTML =
        '<div class="id-card-front">' +
        '<div class="id-topline"><span>' + esc(fc.topline || D.user.name) +
        "</span><span>" + esc(fc.code || "HK / 01") + "</span></div>" +
        '<div class="id-visual" id="idVisual">' +
        '<span class="id-photo" style="background-image:url(\'' + esc(fc.photo || "images/portrait.jpg") + '\')" aria-hidden="true"></span>' +
        '<span class="id-shine" aria-hidden="true"></span>' +
        '<span class="id-glare" aria-hidden="true"></span>' +
        '<span class="id-wordmark" aria-hidden="true">' + esc(fc.wordmark || "HK") + "</span>" +
        '<span class="id-chip"><strong>' + esc(fc.chipMain || "HRBP × AI") +
        "</strong><small>" + esc(fc.chipSub || "OPEN TO WORK") + "</small></span>" +
        "</div>" +
        '<div class="id-identity">' +
        "<p>" + esc(fc.identityTag || "HRBP × AI · 2026") + "</p>" +
        "<h3>" + esc(D.user.name) + "</h3>" +
        "<strong>" + esc(fc.role || D.user.role) + "</strong>" +
        "</div>" +
        '<div class="id-details">' +
        "<span>" + esc(fc.location || "") + "</span>" +
        (email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "") +
        "</div>" +
        '<div class="id-actions">' +
        (email
          ? '<a href="mailto:' + esc(email) + '">' + esc(D.contact.cta || "邮件联系") + " ↗</a>"
          : '<a href="#contact">邮箱待补充</a>') +
        '<a href="' + esc(fc.resumeHref || "#resume") + '"' +
        (fc.resumeDownload ? ' download="' + esc(fc.resumeDownload) + '"' : "") +
        ">" + esc(fc.resumeLabel || "查看简历") + " ↓</a>" +
        "</div>" +
        "</div>";
    }

    initLanyard();
  }

  /* 能力标签掉落区 */
  function renderSkillTags() {
    var layer = $("#skillLayer");
    var cs = D.contactSkills;
    if (!layer || !cs || !cs.tags) return;
    layer.innerHTML = cs.tags
      .map(function (t) {
        var strong = (cs.strong || []).indexOf(t) !== -1;
        return (
          '<li class="falling-skill-tag"' + (strong ? ' data-skill-emphasis="strong"' : "") + ">#" + esc(t) + "</li>"
        );
      })
      .join("");
  }

  /* 工卡物理：拖拽 → 弹簧回中 + 摆动，照片随指针视差 */
  function initLanyard() {
    var rig = $("#lanyardRig");
    var card = $("#idCard");
    var visual = $("#idVisual");
    if (!rig || !card) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
    var st = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, dragging: false, raf: null, last: 0 };
    var pt = { active: false, id: -1, sx: 0, sy: 0, lx: 0, ly: 0, lt: 0, pvx: 0, pvy: 0 };

    function spring(p, v, t, dt) {
      var a = clamp(dt, 0, 1 / 30);
      var nv = v + ((t - p) * 170 - v * 18) * a;
      return { p: p + nv * a, v: nv };
    }
    function apply(x, y, vx, vy) {
      var ext = clamp(vy * 0.35, -28, 72);
      var swing = clamp(Math.atan2(x, 458 + ext) * (-180 / Math.PI), -32, 32);
      var cx = clamp(vx * 0.012, -16, 16);
      var cy = clamp(vy * 0.006, -10, 10);
      rig.style.setProperty("--tether-extension", ext.toFixed(1) + "px");
      rig.style.setProperty("--swing", swing.toFixed(2) + "deg");
      rig.style.setProperty("--card-x", cx.toFixed(1) + "px");
      rig.style.setProperty("--card-y", cy.toFixed(1) + "px");
      rig.style.setProperty("--card-rx", clamp(cy * -0.45, -4.5, 4.5).toFixed(2) + "deg");
      rig.style.setProperty("--card-ry", clamp(cx * 0.65, -10, 10).toFixed(2) + "deg");
      rig.style.setProperty("--card-rz", clamp(cx * 0.16, -2.6, 2.6).toFixed(2) + "deg");
    }
    function frame(now) {
      var dt = st.last === 0 ? 1 / 60 : (now - st.last) / 1000;
      st.last = now;
      var sx = spring(st.x, st.vx, st.tx, dt);
      var sy = spring(st.y, st.vy, st.ty, dt);
      st.x = sx.p; st.vx = sx.v;
      st.y = sy.p; st.vy = sy.v;
      apply(st.x, st.y, st.vx, st.vy);
      if (!st.dragging && Math.abs(st.x - st.tx) < 0.35 && Math.abs(st.y - st.ty) < 0.35 &&
          Math.abs(st.vx) < 4 && Math.abs(st.vy) < 4) {
        st.x = st.tx; st.y = st.ty; st.vx = 0; st.vy = 0;
        st.raf = null; st.last = 0;
        apply(st.x, st.y, 0, 0);
        return;
      }
      st.raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (st.raf == null) { st.last = 0; st.raf = requestAnimationFrame(frame); }
    }
    function bounds() {
      var scene = rig.parentElement;
      var w = Math.max(320, scene ? scene.clientWidth : 320);
      var h = Math.max(480, window.innerHeight);
      return {
        x: clamp(w * 0.44, 130, 300),
        yTop: clamp(h * 0.18, 72, 116),
        yBot: clamp(h * 0.27, 130, 185)
      };
    }
    function release(timeStamp, isUp) {
      if (!pt.active) return;
      pt.active = false;
      var dt = Math.max(0, timeStamp - pt.lt);
      var decay = isUp ? Math.exp(-dt / 90) : 0;
      st.dragging = false;
      st.tx = 0; st.ty = 0;
      st.vx = clamp(st.vx * 0.55 + pt.pvx * decay * 0.45, -1400, 1400);
      st.vy = clamp(st.vy * 0.55 + pt.pvy * decay * 0.45, -1200, 1200);
      card.classList.remove("is-dragging");
      kick();
    }

    card.addEventListener("pointerdown", function (e) {
      // 链接（邮箱 / 简历下载）不走拖拽，否则 preventDefault 会吞掉点击
      if (e.target.closest && e.target.closest("a")) return;
      pt.active = true; pt.id = e.pointerId;
      pt.sx = e.clientX; pt.sy = e.clientY;
      pt.lx = e.clientX; pt.ly = e.clientY; pt.lt = e.timeStamp;
      pt.pvx = 0; pt.pvy = 0;
      st.dragging = true;
      st.tx = 0; st.ty = 0;
      st.vx = 0; st.vy = 0;
      card.classList.add("is-dragging");
      if (card.setPointerCapture) { try { card.setPointerCapture(e.pointerId); } catch (err) {} }
      kick();
      e.preventDefault();
    });
    card.addEventListener("pointermove", function (e) {
      if (!pt.active || e.pointerId !== pt.id) return;
      var b = bounds();
      var dx = e.clientX - pt.sx;
      var dy = e.clientY - pt.sy;
      st.tx = clamp(dx, -b.x, b.x);
      st.ty = clamp(dy, -b.yTop, b.yBot);
      var dt = Math.max(1, e.timeStamp - pt.lt);
      pt.pvx = (e.clientX - pt.lx) / dt * 1000;
      pt.pvy = (e.clientY - pt.ly) / dt * 1000;
      pt.lx = e.clientX; pt.ly = e.clientY; pt.lt = e.timeStamp;
      kick();
    });
    card.addEventListener("pointerup", function (e) { release(e.timeStamp, true); });
    card.addEventListener("pointercancel", function (e) { release(e.timeStamp, false); });
    window.addEventListener("pointerup", function (e) { if (pt.active && e.pointerId === pt.id) release(e.timeStamp, true); });

    if (visual) {
      visual.addEventListener("pointermove", function (e) {
        var r = visual.getBoundingClientRect();
        var fx = clamp((e.clientX - r.left) / Math.max(r.width, 1) * 100, 0, 100);
        var fy = clamp((e.clientY - r.top) / Math.max(r.height, 1) * 100, 0, 100);
        visual.style.setProperty("--profile-pointer-x", fx.toFixed(1) + "%");
        visual.style.setProperty("--profile-pointer-y", fy.toFixed(1) + "%");
        visual.style.setProperty("--profile-shift-x", ((fx / 100 - 0.5) * -10).toFixed(1) + "px");
        visual.style.setProperty("--profile-shift-y", ((fy / 100 - 0.5) * -6).toFixed(1) + "px");
      });
      visual.addEventListener("pointerleave", function () {
        visual.style.setProperty("--profile-pointer-x", "50%");
        visual.style.setProperty("--profile-pointer-y", "50%");
        visual.style.setProperty("--profile-shift-x", "0px");
        visual.style.setProperty("--profile-shift-y", "0px");
      });
    }
  }

  /* ---------- 章节导航轨 ---------- */
  /* ---------- 03 我的思考 · 认知地图 ---------- */
  function renderThinking() {
    var map = $("#thinkingMap");
    if (!map || !D.thinking) return;
    var nodes = D.thinking.nodes || [];
    map.innerHTML = nodes
      .map(function (n) {
        return (
          '<article class="think-node">' +
          '<div class="think-node-top">' +
          '<span class="think-node-dot" aria-hidden="true"></span>' +
          '<span class="think-node-index">' + esc(n.index) + "</span>" +
          "</div>" +
          '<h3 class="think-node-title">' + esc(n.title) + "</h3>" +
          '<div class="think-node-layers">' +
          '<div class="think-layer"><span class="think-layer-k">思考</span><p>' + esc(n.think) + "</p></div>" +
          '<div class="think-layer think-layer--extend"><span class="think-layer-k">延展</span><p>' + esc(n.extend) + "</p></div>" +
          '<div class="think-layer think-layer--anchor"><span class="think-layer-k">落回实践</span><p>' + esc(n.anchor) + "</p></div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderRail() {
    var rail = $("#chapterRail");
    D.chapters.forEach(function (ch) {
      var a = el("a", "rail-item");
      a.href = "#" + ch.id;
      a.setAttribute("data-target", ch.id);
      a.innerHTML = "<span>" + esc(ch.index + " " + ch.label) + "</span><i></i>";
      rail.appendChild(a);
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    // 外部链接带锚点打开时，一律从首屏开始展示，避免直接跳到中间区块。
    // 站内点击导航产生的锚点跳转不受影响。
    var landedWithHash = !!location.hash;
    if (landedWithHash) {
      history.replaceState(null, "", location.pathname + location.search);
    }

    if (location.search.indexOf("noanim") !== -1) {
      document.documentElement.classList.add("no-anim");
    }
    bindText();
    renderHero();
    renderAbout();
    renderProducts();
    renderTrainingPortfolio();
    renderPerfPortfolio();
    renderThinking();
    renderHobbyStack();
    renderResume();
    renderContact();
    renderSkillTags();
    renderRail();
    initBackToTop();

    requestAnimationFrame(function () {
      document.body.classList.add("is-ready");
      if (landedWithHash) {
        // 用 instant 覆盖全局 smooth，确保直接回顶不出现长距离滚动动画
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      if (window.Motion) window.Motion.init();
    });
  }

  /* 回到顶部：滚过首屏后出现 */
  function initBackToTop() {
    var btn = $("#backToTop");
    if (!btn) return;
    var ticking = false;
    function update() {
      var show = window.scrollY > Math.max(window.innerHeight * 0.7, 420);
      btn.classList.toggle("is-visible", show);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    btn.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
