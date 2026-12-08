/* =========================================================
   HK 使用说明书 — 首屏流体背景
   手写 WebGL 着色器：域扭曲噪声 + 指针光斑
   浅色纸张底，湖蓝渐层，随鼠标缓慢流动
   ========================================================= */

(function () {
  "use strict";

  var canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var gl =
    canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false }) ||
    canvas.getContext("webgl", { antialias: false, alpha: false, depth: false }) ||
    canvas.getContext("experimental-webgl");

  if (!gl) return; // 没有 WebGL 就安静降级成纯色纸张底

  var VERT = [
    "attribute vec2 aPos;",
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = aPos * 0.5 + 0.5;",
    "  gl_Position = vec4(aPos, 0.0, 1.0);",
    "}",
  ].join("\n");

  var FRAG = [
    "precision highp float;",
    "varying vec2 vUv;",
    "uniform float uTime;",
    "uniform float uAspect;",
    "uniform vec2 uMouse;",
    "",
    "float hash(vec2 p) {",
    "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);",
    "}",
    "",
    "float noise(vec2 p) {",
    "  vec2 i = floor(p);",
    "  vec2 f = fract(p);",
    "  vec2 u = f * f * (3.0 - 2.0 * f);",
    "  return mix(",
    "    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),",
    "    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),",
    "    u.y",
    "  );",
    "}",
    "",
    "float fbm(vec2 p) {",
    "  float v = 0.0;",
    "  float a = 0.5;",
    "  for (int i = 0; i < 5; i++) {",
    "    v += a * noise(p);",
    "    p = p * 2.03 + vec2(3.1, 1.7);",
    "    a *= 0.5;",
    "  }",
    "  return v;",
    "}",
    "",
    "void main() {",
    "  vec2 uv = vUv;",
    "  vec2 p = uv - 0.5;",
    "  p.x *= uAspect;",
    "  p *= 1.55;",
    "",
    "  float t = uTime * 0.055;",
    "",
    "  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t)));",
    "  vec2 r = vec2(",
    "    fbm(p + 3.1 * q + vec2(1.7, 9.2) + t * 0.6),",
    "    fbm(p + 3.1 * q + vec2(8.3, 2.8) - t * 0.5)",
    "  );",
    "  float f = fbm(p + 2.3 * r);",
    "",
    "  vec2 mp = uMouse - 0.5;",
    "  mp.x *= uAspect;",
    "  float md = length(p - mp * 1.5);",
    "  float glow = smoothstep(1.25, 0.0, md) * 0.45;",
    "",
    "  vec3 paper = vec3(0.988, 0.988, 0.980);",
    "  vec3 tint  = vec3(0.902, 0.965, 0.976);",
    "  vec3 mid   = vec3(0.616, 0.878, 0.925);",
    "  vec3 deep  = vec3(0.031, 0.569, 0.698);",
    "",
    "  float band = smoothstep(0.32, 1.02, f + glow * 0.55);",
    "  vec3 col = mix(paper, tint, band);",
    "  col = mix(col, mid, smoothstep(0.62, 1.12, f + r.x * 0.35 + glow * 0.4) * 0.55);",
    "  col = mix(col, deep, smoothstep(0.86, 1.34, f + r.y * 0.4 + glow * 0.45) * 0.34);",
    "",
    "  float fadeY = smoothstep(0.0, 0.26, uv.y) * (1.0 - smoothstep(0.70, 1.0, uv.y));",
    "  float fadeX = smoothstep(0.0, 0.10, uv.x) * (1.0 - smoothstep(0.90, 1.0, uv.x));",
    "  float fade = clamp(fadeY * fadeX, 0.0, 1.0);",
    "",
    "  col = mix(paper, col, fade * 0.95);",
    "  gl_FragColor = vec4(col, 1.0);",
    "}",
  ].join("\n");

  function compile(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  var vs = compile(gl.VERTEX_SHADER, VERT);
  var fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;

  var program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  var aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  var uTime = gl.getUniformLocation(program, "uTime");
  var uAspect = gl.getUniformLocation(program, "uAspect");
  var uMouse = gl.getUniformLocation(program, "uMouse");

  var scale = 0.62; // 低分辨率渲染再拉伸，省电且自带柔化
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    var w = Math.max(1, Math.floor(canvas.clientWidth * dpr * scale));
    var h = Math.max(1, Math.floor(canvas.clientHeight * dpr * scale));
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform1f(uAspect, w / h);
  }

  var mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  window.addEventListener(
    "pointermove",
    function (e) {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    },
    { passive: true }
  );

  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0 }
    ).observe(canvas);
  }

  var start = performance.now();
  var frame = 0;

  function render(now) {
    frame = window.requestAnimationFrame(render);
    if (!visible) return;

    resize();
    mouse.x += (mouse.tx - mouse.x) * 0.045;
    mouse.y += (mouse.ty - mouse.y) * 0.045;

    gl.uniform1f(uTime, (now - start) / 1000);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  resize();
  frame = window.requestAnimationFrame(render);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      window.cancelAnimationFrame(frame);
    } else {
      frame = window.requestAnimationFrame(render);
    }
  });
})();
