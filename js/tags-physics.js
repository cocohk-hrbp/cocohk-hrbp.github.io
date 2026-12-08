/* 能力标签掉落区：Matter.js 掉落 + 鼠标约束拖拽 + 离开回位
   行为对齐参考站 contact-skill-field（drop-drag-reset） */
(function () {
  "use strict";

  var stage = document.getElementById("skillStage");
  if (!stage) return;
  var layer = document.getElementById("skillLayer");
  if (!layer) return;
  if (typeof Matter === "undefined") {
    stage.dataset.physicsState = "static";
    return;
  }

  var canRun = window.matchMedia("(min-width: 821px) and (hover: hover) and (pointer: fine)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setState(s) { stage.dataset.physicsState = s; }

  /* 移动端 / 触屏 / 减少动效：保持普通排列，不做物理 */
  function teardownTags() {
    tags.forEach(function (t) {
      ["position", "left", "top", "width", "height", "margin", "transform", "z-index"]
        .forEach(function (p) { t.style.removeProperty(p); });
    });
    setState("static");
  }

  var tags = [].slice.call(layer.querySelectorAll(".falling-skill-tag"));
  var homes = [];
  var env = null;          // { engine, bodies, homes, mouseConstraint, frameId, resetTimer, w, h }
  var inView = false;
  var resizeTimer = null;

  function paint(env) {
    env.bodies.forEach(function (b, i) {
      var h = env.homes[i];
      var x = b.position.x - h.width / 2;
      var y = b.position.y - h.height / 2;
      tags[i].style.transform =
        "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) rotate(" + b.angle.toFixed(3) + "rad)";
    });
  }

  function stopLoop(e) {
    if (e.frameId !== null) { cancelAnimationFrame(e.frameId); e.frameId = null; }
  }

  function removeMouse(e) {
    if (!e.mouseConstraint) return;
    Matter.Composite.remove(e.engine.world, e.mouseConstraint);
    Matter.Events.off(e.mouseConstraint);
    Matter.Mouse.clearSourceEvents(e.mouseConstraint.mouse);
    e.mouseConstraint = null;
  }

  function addMouse(e) {
    if (e.mouseConstraint) return;
    var mouse = Matter.Mouse.create(stage);
    var mc = Matter.MouseConstraint.create(e.engine, {
      mouse: mouse,
      constraint: { stiffness: 0.19, damping: 0.08, render: { visible: false } }
    });
    Matter.Composite.add(e.engine.world, mc);
    e.mouseConstraint = mc;
  }

  function loop(e) {
    if (e.frameId !== null) return;
    var tick = function () {
      if (!e.active) { stopLoop(e); return; }
      Matter.Engine.update(e.engine, 1000 / 60);
      paint(e);
      e.frameId = requestAnimationFrame(tick);
    };
    e.frameId = requestAnimationFrame(tick);
  }

  function activate() {
    if (!env || env.active || !inView) return;
    if (env.resetTimer !== null) { window.clearTimeout(env.resetTimer); env.resetTimer = null; }
    env.active = true;
    env.engine.gravity.y = 1;
    addMouse(env);
    env.bodies.forEach(function (b, i) {
      Matter.Body.setStatic(b, false);
      Matter.Body.setVelocity(b, { x: (i % 5 - 2) * 0.42, y: i % 3 * 0.08 });
      Matter.Body.setAngularVelocity(b, (i % 7 - 3) * 0.0025);
    });
    setState("active");
    loop(env);
  }

  function reset(silent) {
    if (!env) return;
    if (env.resetTimer !== null) { window.clearTimeout(env.resetTimer); env.resetTimer = null; }
    env.active = false;
    env.engine.gravity.y = 0;
    stopLoop(env);
    removeMouse(env);
    setState(silent ? "ready" : "resetting");
    void stage.offsetWidth; /* 触发 resetting 过渡 */
    env.bodies.forEach(function (b, i) {
      var h = env.homes[i];
      Matter.Body.setStatic(b, true);
      Matter.Body.setPosition(b, { x: h.x, y: h.y });
      Matter.Body.setAngle(b, 0);
      Matter.Body.setVelocity(b, { x: 0, y: 0 });
      Matter.Body.setAngularVelocity(b, 0);
    });
    paint(env);
    if (!silent) {
      env.resetTimer = window.setTimeout(function () {
        env.resetTimer = null;
        if (!env.active) setState("ready");
      }, 560);
    }
  }

  function destroy() {
    if (!env) return;
    if (env.resetTimer !== null) { window.clearTimeout(env.resetTimer); env.resetTimer = null; }
    stopLoop(env);
    removeMouse(env);
    Matter.Composite.clear(env.engine.world, false, true);
    Matter.Engine.clear(env.engine);
    env = null;
    teardownTags();
  }

  function build() {
    destroy();
    var rect = stage.getBoundingClientRect();
    var w = stage.clientWidth;
    var h = stage.clientHeight;
    if (w < 320 || h < 240) return;

    homes = tags.map(function (t) {
      var r = t.getBoundingClientRect();
      return {
        element: t,
        x: r.left - rect.left + r.width / 2,
        y: r.top - rect.top + r.height / 2,
        width: r.width,
        height: r.height
      };
    });

    homes.forEach(function (hm) {
      var t = hm.element;
      t.style.position = "absolute";
      t.style.left = "0";
      t.style.top = "0";
      t.style.width = hm.width + "px";
      t.style.height = hm.height + "px";
      t.style.margin = "0";
    });

    var engine = Matter.Engine.create();
    engine.gravity.y = 0;

    var bodies = homes.map(function (hm, i) {
      return Matter.Bodies.rectangle(hm.x, hm.y, hm.width, hm.height, {
        restitution: 0.62,
        friction: 0.17,
        frictionAir: 0.019,
        chamfer: { radius: Math.min(hm.height / 2, 24) },
        label: "skill-tag-" + i
      });
    });

    var walls = [
      Matter.Bodies.rectangle(w / 2, h + 96 / 2 - 2, w + 192, 96, { isStatic: true }),
      Matter.Bodies.rectangle(-96 / 2, h / 2, 96, h * 2, { isStatic: true }),
      Matter.Bodies.rectangle(w + 96 / 2, h / 2, 96, h * 2, { isStatic: true }),
      Matter.Bodies.rectangle(w / 2, -96 / 2, w + 192, 96, { isStatic: true })
    ];

    Matter.Composite.add(engine.world, walls.concat(bodies));
    env = {
      engine: engine,
      bodies: bodies,
      homes: homes,
      mouseConstraint: null,
      frameId: null,
      resetTimer: null,
      w: w,
      h: h,
      active: false
    };
    paint(env);
    setState("ready");
  }

  /* 布局 + 观察器 */
  function init() {
    if (!canRun.matches || reduceMotion.matches) { teardownTags(); return; }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { build(); });
    } else {
      build();
    }
  }

  var io = new IntersectionObserver(function (entries) {
    inView = entries[0].isIntersecting;
    if (!env) return;
    if (inView) activate();
    else reset(true);
  }, { threshold: 0.24 });

  var ro = new ResizeObserver(function () {
    if (!env) return;
    var w = stage.clientWidth;
    var h = stage.clientHeight;
    if (Math.abs(w - env.w) < 2 && Math.abs(h - env.h) < 2) return;
    if (resizeTimer !== null) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () { build(); }, 140);
  });

  canRun.addEventListener("change", init);
  reduceMotion.addEventListener("change", init);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) reset(true);
  });
  stage.addEventListener("pointerenter", function () { activate(); });
  stage.addEventListener("pointerleave", function () { reset(false); });

  /* app.js 在 DOMContentLoaded 才渲染标签，这里等标签就绪再初始化 */
  function boot() {
    tags = [].slice.call(layer.querySelectorAll(".falling-skill-tag"));
    if (!tags.length) { window.setTimeout(boot, 120); return; }
    init();
    if (canRun.matches && !reduceMotion.matches) {
      io.observe(stage);
      ro.observe(stage);
    }
  }
  boot();
})();
