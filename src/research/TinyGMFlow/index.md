---
# Unlisted for now: no entry on the publications or news pages, kept out of search engines and the sitemap.
noindex: true
eleventyExcludeFromCollections: true

title: "TinyGMFlow: Learning Edge Optical Flow via Global Matching and Iterative Warping"
title_html: '<span class="tgm-accent">TinyGM</span>Flow: Learning Edge Optical Flow via Global Matching and Iterative Warping'
description: "TinyGMFlow is a 0.70M-parameter optical flow network that matches every pixel against the whole second frame and then warps and refines the flow, with only operators that edge accelerators support. In INT4 on a Hailo-10H it reaches 3.76/5.24 EPE on Sintel Clean/Final."
keywords: [optical flow, edge AI, Hailo-10H, global matching, warping, 4-bit quantization, INT4, iterative refinement, tiny robots, TinyGMFlow]

citation_date: "2026/12"

authors:
  - name: "Xiao'ao Song"
    url: "https://scholar.google.com/citations?hl=en&user=Nvmjf1gAAAAJ"
  - name: Chahat Deep Singh
    url: https://chahatdeep.github.io/
affiliations:
  - Perception, Robotics, AI and Sensing (PRAISe) Lab, University of Colorado Boulder

links:
  - text: arXiv (Coming Soon)
    url: "#coming-soon"
    icon: ai ai-arxiv
  - text: Results
    url: "#results"
    icon: fas fa-chart-line
  - text: Video (Coming Soon)
    url: "#coming-soon"
    icon: fab fa-youtube
  - text: Code (Coming Soon)
    url: "#coming-soon"
    icon: fab fa-github
  - text: BibTeX (Coming Soon)
    url: "#coming-soon"
    icon: fas fa-quote-right

teaser:
  image: static/images/teaser.png
  alt: "Left: a warp-free edge network correlates over a fixed window, so a match beyond its range is out of reach. Middle: TinyGMFlow matches every pixel against the whole second frame. Right: it then warps the second frame by the current flow and refines it locally."
  caption: "**Global Matching, Then Warping, on the Accelerator.** Warp-free edge networks search a fixed window, so a match beyond it is out of reach. TinyGMFlow matches every pixel against the whole second frame, then warps and refines, and both steps compile into a single static INT4 graph on the Hailo-10H."

math: true
---

<style>
:root { --tgm-rose: #d6336c; --tgm-rose-text: #c2255c; }
:root[data-theme="dark"] { --tgm-rose: #f06595; --tgm-rose-text: #f783ac; }
.publication-title .tgm-accent { color: var(--tgm-rose-text); }
.content .tgm-paper .media-figure img {
  box-sizing: border-box;
  padding: clamp(6px, 1.5vw, 16px);
  background: #ffffff;
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
}
</style>

<div class="stat-strip">
  <div class="stat-card"><span class="stat-value">0.70<small>M</small></span><span class="stat-label">parameters, global matching and warping in one static INT4 graph</span></div>
  <div class="stat-card"><span class="stat-value">3.76</span><span class="stat-label">INT4 EPE on Sintel Clean, down from 4.76 for NibbleFlow</span></div>
  <div class="stat-card"><span class="stat-value">36%</span><span class="stat-label">lower INT4 error on displacements beyond 128 pixels</span></div>
  <div class="stat-card"><span class="stat-value">5.64</span><span class="stat-label">FPS in INT4 on the Hailo-10H at 448×1024</span></div>
</div>

## Abstract

Iterative optical flow networks warp the features of the second frame by the current flow before each refinement step, but the edge accelerators on small robots execute only static graphs and cannot perform this warp. Existing edge networks such as TinyFlow and NibbleFlow therefore correlate over a fixed window instead, so refinement cannot recenter its search on the current estimate, and the largest recoverable displacement is limited to the search radius of the window.

We present **TinyGMFlow**, an edge optical flow network that removes both limits with only operators that edge accelerators support. A transformer matches every pixel against the whole second frame, so the initial flow is not bounded by a search window, and iterative refinement then warps the features with a function that compiles into a static graph. With **0.70M parameters**, TinyGMFlow runs in INT4 on a Hailo-10H and reaches a Sintel end-point error (EPE) of **3.76 (clean) and 5.24 (final)**, compared with 4.76 and 5.68 for NibbleFlow, and reduces the error on displacements beyond 128 pixels by **36%** (from 113.27 to 72.03 on the clean pass).

## Architecture

<div class="tgm-paper">

{% figure src="static/images/architecture.png", alt="TinyGMFlow architecture: a shared encoder, global matching at 1/32, and warp, directional correlation and SEM refinement at 1/32, 1/16 and 1/8", caption="**(a)** Global matching at 1/32 gives the initial flow; every iteration then warps the second frame, correlates along fixed directions and refines the flow with an SEM update block. **(b)** Global matching and the warp use only matrix products, softmax, normalization and elementwise operations." %}

</div>

## Find the Match, Then Follow It

Drag the true match anywhere in the second frame, then step through the iterations. A fixed window stays centered on the pixel, so a match outside it is never reached. TinyGMFlow first matches against the whole frame, then warps the window to its estimate and refines locally.

<figure class="tf-widget" id="tgm-widget">
<div class="tgm-panels">
<div class="tgm-panel">
<div class="tgm-panel-title"><span class="tgm-swatch tgm-sw-fixed"></span>Fixed window (warp-free)</div>
<svg class="tf-svg tgm-svg" id="tgm-svg-fixed" viewBox="0 0 260 260" tabindex="0" role="img" aria-label="Fixed search window around the pixel. Drag to move the true match."></svg>
<div class="tf-status" id="tgm-status-fixed"></div>
</div>
<div class="tgm-panel">
<div class="tgm-panel-title"><span class="tgm-swatch tgm-sw-ours"></span>TinyGMFlow</div>
<svg class="tf-svg tgm-svg" id="tgm-svg-ours" viewBox="0 0 260 260" tabindex="0" role="img" aria-label="Global matching and warped window. Drag to move the true match."></svg>
<div class="tf-status" id="tgm-status-ours"></div>
</div>
</div>
<div class="tf-range-row tgm-iter-row"><label for="tgm-iter">Step</label><input type="range" id="tgm-iter" min="0" max="3" value="0"><output id="tgm-iter-out"></output></div>
<figcaption>Black dot: the pixel <em>x</em>. Gold star: its true match. Orange: the fixed window. Rose: global matching (shade) and the warped window around the current estimate (ring).</figcaption>
</figure>

<style>
#tgm-widget { max-width: 720px; margin-left: auto; margin-right: auto; padding: 1rem; }
#tgm-widget .tgm-panels { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1rem; }
#tgm-widget .tgm-panel-title { font-weight: 700; font-size: 0.92rem; margin-bottom: 0.4rem; color: var(--pp-ink); display: flex; align-items: center; gap: 0.45rem; }
#tgm-widget .tgm-swatch { width: 0.8rem; height: 0.8rem; border-radius: 3px; display: inline-block; }
#tgm-widget .tgm-sw-fixed { background: var(--tf-orange); }
#tgm-widget .tgm-sw-ours { background: var(--tgm-rose); }
#tgm-widget .tgm-svg { touch-action: none; cursor: crosshair; border-radius: var(--pp-radius-md); }
#tgm-widget .tgm-svg:focus-visible { outline: 2px solid var(--pp-gold); outline-offset: 3px; }
#tgm-widget .tf-status { margin-top: 0.5rem; padding: 0.45rem 0.7rem; font-size: 0.84rem; min-height: 3.2em; }
#tgm-widget .tgm-iter-row { grid-template-columns: 3rem minmax(0, 1fr) 11rem; margin-top: 0.8rem; }
#tgm-widget .tgm-iter-row input[type="range"] { accent-color: var(--tgm-rose); }
#tgm-widget .tgm-iter-row output { font-weight: 600; font-size: 0.85rem; text-align: left; }
#tgm-widget figcaption { margin-top: 0.6rem; font-size: 0.84rem; }
@media (max-width: 640px) { #tgm-widget .tgm-panels { grid-template-columns: minmax(0, 1fr); } #tgm-widget .tgm-iter-row { grid-template-columns: 3rem minmax(0, 1fr); } #tgm-widget .tgm-iter-row output { grid-column: 1 / -1; } }
</style>

<script>
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("tgm-widget"); if (!root) return;
  var N = 13, C = 6, cell = 20, R_FIX = 2, R_LOC = 1;
  var STEPS = ["Start", "Iteration 1", "Iteration 2", "Iteration 3"];
  var st = { tx: 4.4, ty: -3.3, k: 0 };
  var iter = document.getElementById("tgm-iter");
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); }
  function px(v) { return (C + v) * cell + cell / 2; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

  /* Fixed window: correlation only within +-R_FIX of x, refinement moves toward the best cell inside it. */
  function fixedPath() {
    var best = [clamp(st.tx, -R_FIX, R_FIX), clamp(st.ty, -R_FIX, R_FIX)];
    var u = [0, 0], path = [u.slice()];
    for (var k = 1; k <= 3; k++) { u = [u[0] + 0.65 * (best[0] - u[0]), u[1] + 0.65 * (best[1] - u[1])]; path.push(u.slice()); }
    return path;
  }
  /* TinyGMFlow: global matching gives u0 (softmax expectation, slightly pulled to the mean), then warp + local refinement. */
  function oursPath() {
    var u = [st.tx * 0.82 + 0.35, st.ty * 0.82 - 0.3], path = [u.slice()];
    for (var k = 1; k <= 3; k++) {
      var d = [st.tx - u[0], st.ty - u[1]];
      var stepx = clamp(0.7 * d[0], -R_LOC - 0.5, R_LOC + 0.5), stepy = clamp(0.7 * d[1], -R_LOC - 0.5, R_LOC + 0.5);
      u = [u[0] + stepx, u[1] + stepy]; path.push(u.slice());
    }
    return path;
  }
  function grid(svg) {
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++)
      el("rect", { x: i * cell + 1, y: j * cell + 1, width: cell - 2, height: cell - 2, rx: 3, fill: "var(--tf-grid)" }, svg);
  }
  function marks(svg, u, color) {
    var x0 = px(0), y0 = px(0);
    el("circle", { cx: px(st.tx), cy: px(st.ty), r: 8, fill: "none", stroke: "var(--pp-gold)", "stroke-width": 2, "stroke-dasharray": "3 2" }, svg);
    el("path", { d: star(px(st.tx), px(st.ty), 7, 3), fill: "var(--pp-gold)", stroke: "var(--pp-ink)", "stroke-width": 1 }, svg);
    el("line", { x1: x0, y1: y0, x2: px(u[0]), y2: px(u[1]), stroke: color, "stroke-width": 2.4 }, svg);
    el("circle", { cx: px(u[0]), cy: px(u[1]), r: 4.5, fill: color, stroke: "var(--pp-ink)", "stroke-width": 1 }, svg);
    el("circle", { cx: x0, cy: y0, r: 4.5, fill: "var(--pp-ink)" }, svg);
    el("text", { x: x0 - 7, y: y0 - 6, "text-anchor": "end", "font-size": 12, class: "tf-strong" }, svg, "x");
  }
  function star(cx, cy, ro, ri) {
    var d = "";
    for (var i = 0; i < 10; i++) {
      var r = i % 2 ? ri : ro, a = -Math.PI / 2 + i * Math.PI / 5;
      d += (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + "Z";
  }
  function drawFixed() {
    var svg = document.getElementById("tgm-svg-fixed"); clear(svg); grid(svg);
    el("rect", { x: px(-R_FIX) - cell / 2, y: px(-R_FIX) - cell / 2, width: (2 * R_FIX + 1) * cell, height: (2 * R_FIX + 1) * cell,
      fill: "var(--tf-orange)", "fill-opacity": 0.28, stroke: "var(--tf-orange)", "stroke-width": 2.5, rx: 4 }, svg);
    var u = fixedPath()[st.k]; marks(svg, u, "var(--tf-orange)");
    var inside = Math.abs(st.tx) <= R_FIX + 0.5 && Math.abs(st.ty) <= R_FIX + 0.5;
    var err = dist(u, [st.tx, st.ty]), s = document.getElementById("tgm-status-fixed");
    s.classList.toggle("tf-bad", !inside);
    s.innerHTML = (inside ? "<strong>Inside the window.</strong> " : "<strong>Out of reach.</strong> The window never moves, so the estimate stops at its border. ") +
      "Error " + err.toFixed(1) + " cells.";
  }
  function drawOurs() {
    var svg = document.getElementById("tgm-svg-ours"); clear(svg);
    var path = oursPath();
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var dx = i - C - st.tx, dy = j - C - st.ty, w = Math.exp(-(dx * dx + dy * dy) / 2.2);
      el("rect", { x: i * cell + 1, y: j * cell + 1, width: cell - 2, height: cell - 2, rx: 3, fill: "var(--tf-grid)" }, svg);
      if (st.k === 0 && w > 0.02) el("rect", { x: i * cell + 1, y: j * cell + 1, width: cell - 2, height: cell - 2, rx: 3, fill: "var(--tgm-rose)", "fill-opacity": (0.12 + 0.75 * w).toFixed(2) }, svg);
    }
    if (st.k === 0) {
      el("rect", { x: 1, y: 1, width: N * cell - 2, height: N * cell - 2, fill: "none", stroke: "var(--tgm-rose)", "stroke-width": 2, "stroke-dasharray": "6 4", rx: 6 }, svg);
    } else {
      var c = path[st.k - 1];
      el("rect", { x: px(c[0]) - (R_LOC + 0.5) * cell, y: px(c[1]) - (R_LOC + 0.5) * cell, width: (2 * R_LOC + 1) * cell, height: (2 * R_LOC + 1) * cell,
        fill: "var(--tgm-rose)", "fill-opacity": 0.22, stroke: "var(--tgm-rose)", "stroke-width": 2.5, rx: 4 }, svg);
      if (st.k >= 1) el("path", { d: "M" + px(0) + " " + px(0) + "L" + px(c[0]) + " " + px(c[1]), stroke: "var(--tgm-rose)", "stroke-width": 1.4, "stroke-dasharray": "3 3", fill: "none" }, svg);
    }
    var u = path[st.k]; marks(svg, u, "var(--tgm-rose)");
    var err = dist(u, [st.tx, st.ty]), s = document.getElementById("tgm-status-ours");
    s.classList.remove("tf-bad");
    s.innerHTML = (st.k === 0 ? "<strong>Global matching.</strong> Every cell of the second frame is compared, so the match is found wherever it is. "
      : "<strong>Warp and refine.</strong> The window is recentered on the current estimate and the flow is refined locally. ") +
      "Error " + err.toFixed(1) + " cells.";
  }
  function draw() {
    document.getElementById("tgm-iter-out").textContent = STEPS[st.k] + (st.k === 0 ? " (initial flow)" : "");
    drawFixed(); drawOurs();
  }
  function setFromEvent(svg, ev) {
    var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse());
    st.tx = clamp(p.x / cell - C - 0.5, -C, C); st.ty = clamp(p.y / cell - C - 0.5, -C, C);
    draw();
  }
  ["tgm-svg-fixed", "tgm-svg-ours"].forEach(function (id) {
    var svg = document.getElementById(id), dragging = false;
    svg.addEventListener("pointerdown", function (e) { dragging = true; svg.setPointerCapture(e.pointerId); setFromEvent(svg, e); });
    svg.addEventListener("pointermove", function (e) { if (dragging) setFromEvent(svg, e); });
    svg.addEventListener("pointerup", function () { dragging = false; });
    svg.addEventListener("keydown", function (e) {
      var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!m) return; e.preventDefault();
      st.tx = clamp(st.tx + m[0], -C, C); st.ty = clamp(st.ty + m[1], -C, C); draw();
    });
  });
  iter.addEventListener("input", function () { st.k = +iter.value; draw(); });
  draw();
})();
</script>

### Global Matching on the Accelerator

At 1/32, every pixel is matched against the whole second frame, as in GMFlow. With so few tokens (448 per frame at 448×1024), the attention is global and single-headed, and the flow is the expected position of the match minus the pixel's own position:

$$
\mathbf{P} = \mathrm{softmax}\!\Big(\frac{\hat{\mathbf{f}}_1\mathbf{W}_q\,(\hat{\mathbf{f}}_2\mathbf{W}_k)^\top}{\sqrt{d}}\Big),
\qquad
\mathbf{U}_m = \mathbf{P}\mathbf{X}-\mathbf{X}.
$$

The match may lie anywhere in the frame, and the module costs only 0.39 GMACs.

### Accelerator-Compatible Warping

Bilinear sampling weights each position by the tent function, and the tent function is a sum of ReLUs:

$$
\kappa(t)=\max(0,1-|t|)=\mathrm{ReLU}(t+1)-2\,\mathrm{ReLU}(t)+\mathrm{ReLU}(t-1).
$$

The warp therefore becomes a matrix product of ReLU weights with the features, the same operation as attention. It matches `grid_sample` to within $$10^{-5}$$, needs no gather and compiles into the static graph. At 1/8, where the dense product is too large, each 2×2 block is first moved by the rounded 1/16 flow and the warp is applied within a 4×4 patch; in FP32 this raises the Sintel EPE by only 0.004.

## Qualitative Results

<div class="tgm-paper">

{% figure src="static/images/qualitative.jpg", alt="Flow of GMFlow in FP32 and of NanoFlowNet, EdgeFlowNet, NibbleFlow and TinyGMFlow in INT4 on FlyingChairs and Sintel, with the EPE of each flow map", caption="FlyingChairs and Sintel. The number in each flow map is its EPE. GMFlow is in FP32 for reference; the edge networks are in INT4." %}

</div>

<div id="results"></div>

## Quantitative Results

### Comparison with Edge Optical Flow Networks

| Model | Params | GMACs | Precision | Sintel Clean | Sintel Final | Chairs | FPS |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| GMFlow (reference) | 4.7M | 202.93 | FP32 | 1.50 | 2.96 | 1.26 | – |
| GMFlow + 1 refinement (reference) | 4.7M | 505.54 | FP32 | 1.08 | 2.47 | 1.18 | – |
| NanoFlowNet | 0.17M | 0.93 | FP32 / INT4 | 9.35 / 14.14 | 9.83 / 14.31 | 7.04 / 10.39 | – |
| EdgeFlowNet | 2.75M | 19.98 | FP32 / INT4 | 7.41 / 8.65 | 8.25 / 9.22 | 3.56 / 5.50 | – |
| NibbleFlow | 0.51M | 6.97 | FP32 / INT4 | 3.88 / 4.76 | 4.76 / 5.68 | **2.45 / 3.14** | – |
| **TinyGMFlow (Ours)** | 0.70M | 7.09 | FP32 / INT4 | **2.86 / 3.76** | **4.37 / 5.24** | 2.84 / 3.44 | 5.64 |

<p class="table-note">EPE in pixels, lower is better. Trained on FlyingChairs and FlyingThings3D; tested on Sintel (train) and the FlyingChairs validation set. GMFlow cannot be deployed and is shown for reference only. FPS: INT4 on the Hailo-10H, batch size 1. Bold: best deployable model.</p>

### Large Displacements

| Sintel Clean, INT4 | All | 0–10 px | 10–40 px | 40–80 px | 80–128 px | > 128 px |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| NibbleFlow | 4.76 | **1.35** | 5.51 | 14.92 | 31.21 | 113.27 |
| **TinyGMFlow (Ours)** | **3.76** | 1.54 | **4.82** | **10.09** | **17.48** | **72.03** |

<p class="table-note">EPE by ground-truth flow magnitude. The gap grows with the displacement: beyond 128 pixels, where the fixed window of NibbleFlow can no longer reach the match, TinyGMFlow lowers the error by 36%.</p>

<div class="pp-contact"><span class="pp-contact-label">Contact</span><a href="mailto:xiaoao.song@colorado.edu"><i class="fas fa-envelope" aria-hidden="true"></i><span>xiaoao.song@colorado.edu</span></a><a href="mailto:chahat.singh@colorado.edu"><i class="fas fa-envelope" aria-hidden="true"></i><span>chahat.singh@colorado.edu</span></a></div>
