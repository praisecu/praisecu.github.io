---
title: "NibbleFlow: Sign-Exponent-Mantissa Refinement for 4-Bit Optical Flow"
# Optional: the same title with markup for the page heading only (tab title and metadata use title).
title_html: '<span class="title-accent">Nibble</span>Flow: <span class="sem">S</span>ign-<span class="sem">E</span>xponent-<span class="sem">M</span>antissa Refinement for 4-Bit Optical Flow'
description: "SEM replaces the linear output layer of iterative optical flow networks with a floating point step, a sign, an exponent and a mantissa. It reduces the error that 4-bit weights add by up to 86%, and NibbleFlow, built around it, runs on a Hailo-8 with 0.51M parameters."
image: static/images/social-card.jpg
keywords: [optical flow, edge AI, Hailo-8, 4-bit quantization, INT4, iterative refinement, tiny robots, NibbleFlow, SEM]

citation_date: "2026/11"

authors:
  - name: "Xiao'ao Song"
    url: "https://scholar.google.com/citations?hl=en&user=Nvmjf1gAAAAJ"
  - name: Chahat Deep Singh
    url: https://chahatdeep.github.io/
affiliations:
  - Perception, Robotics, AI and Sensing (PRAISe) Lab, University of Colorado Boulder

links:
  - text: arXiv
    url: https://arxiv.org/abs/2611.35978
    icon: ai ai-arxiv
  - text: Results
    url: "#results"
    icon: fas fa-chart-line
  - text: Video
    url: https://www.youtube.com/watch?v=bh8htAmPzB4
    icon: fab fa-youtube
  - text: Code (Coming Soon)
    url: "#coming-soon"
    icon: fab fa-github
  - text: BibTeX
    url: "#BibTeX"
    icon: fas fa-quote-right

teaser:
  image: static/images/teaser.png
  alt: "Flow of RAFT-small, RAPIDFlow and NibbleFlow on a Sintel clean pair in FP32, with 4-bit weights and a linear output layer, and with 4-bit weights and SEM, with FP32 marked as running on a PC and the 4-bit columns on the Hailo-8/10"
  caption: "**Swap One Layer, Keep the Flow.** With 4-bit weights, SEM recovers most of the FP32 accuracy of every network, and NibbleFlow with SEM runs on the Hailo‑8."

math: true

bibtex: |
  @misc{song2026nibbleflow,
    title         = {NibbleFlow: Sign-Exponent-Mantissa Refinement for 4-Bit Optical Flow},
    author        = {Song, Xiao'ao and Singh, Chahat Deep},
    year          = {2026},
    eprint        = {2611.35978},
    archivePrefix = {arXiv},
    primaryClass  = {cs.CV},
    url           = {https://arxiv.org/abs/2611.35978}
  }
---

<style>
:root {
  --nf-ours: var(--sem, #22702f);
  --nf-ours-soft: rgba(34, 112, 47, 0.10);
  --nf-lin: #8a6a12;
  --nf-lin-soft: rgba(207, 170, 70, 0.16);
  --nf-base: #8b8b84;
}
:root[data-theme="dark"] {
  --nf-ours-soft: rgba(141, 220, 146, 0.13);
  --nf-lin: #e3c271;
  --nf-lin-soft: rgba(214, 189, 114, 0.14);
  --nf-base: #9a9a92;
}

/* tighter space above the section headings on this page */
.content.page-content h2:not(:first-child) { margin-top: 2.25rem; }
/* subsection headings and their one-line intros, centred like the section headings */
.content.page-content h3, .content.page-content h3 + p { text-align: center; }

/* ---- Four results under the teaser --------------------------------------- */
.content.page-content .nf-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0.6rem 0 2.4rem;
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  background: var(--pp-surface);
  overflow: hidden;
}
.nf-fact {
  display: flex;
  flex-direction: column;
  padding: 1.15rem 1.25rem 1.1rem;
  border-left: 1px solid var(--pp-border);
  text-align: left;
}
.nf-fact:first-child { border-left: 0; }
.nf-fact-kicker {
  font-family: var(--pp-font-heading);
  font-size: 0.68rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--pp-gold-text);
}
.nf-fact-num {
  margin-top: 0.5rem;
  font-family: var(--pp-font-heading);
  font-size: 2.6rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--pp-ink);
}
.nf-fact-num small {
  margin-left: 0.2em;
  font-size: 0.38em;
  font-weight: 700;
  letter-spacing: 0;
  color: var(--pp-muted);
}
.nf-fact-viz {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.45rem;
  min-height: 3.9rem;
  margin: 0.7rem 0 0.65rem;
}
.nf-fact-text {
  font-size: 0.84rem;
  line-height: 1.4;
  color: var(--pp-muted);
}
.nf-fbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.2rem 0.5rem;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
  color: var(--pp-muted);
}
.nf-fbar i {
  grid-column: 1 / -1;
  display: block;
  width: var(--w);
  min-width: 6px;
  height: 6px;
  border-radius: 3px;
  background: var(--nf-base);
}
.nf-fbar.is-lin i { background: var(--nf-lin); }
.nf-fbar.is-ours { color: var(--pp-ink); font-weight: 700; }
.nf-fbar.is-ours i { background: var(--nf-ours); }

@media (max-width: 900px) {
  .content.page-content .nf-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nf-fact:nth-child(odd) { border-left: 0; }
  .nf-fact:nth-child(n + 3) { border-top: 1px solid var(--pp-border); }
}
@media (max-width: 480px) {
  .nf-fact { padding: 0.95rem 0.85rem 0.9rem; }
  .nf-fact-num { font-size: 2rem; }
  .nf-fact-text { font-size: 0.78rem; }
  .nf-fbar { font-size: 0.64rem; }
}
@media (max-width: 340px) {
  .content.page-content .nf-facts { grid-template-columns: minmax(0, 1fr); }
  .nf-fact { border-left: 0; }
  .nf-fact:nth-child(n + 2) { border-top: 1px solid var(--pp-border); }
  .nf-fact-viz { min-height: 0; }
}
</style>

<figure class="tf-widget nf-trend" id="nf-trend">
<div class="nf-trend-head"><span class="nf-trend-title">Sintel Clean EPE, FP32 vs. 4-Bit Weights</span><span class="tf-legend nf-trend-legend"><span style="--sw:var(--nf-f32)">FP32</span><span style="--sw:var(--rb-lin-bottom)">4-Bit, Linear</span><span style="--sw:var(--sem)">4-Bit, SEM (Ours)</span></span></div>
<svg class="tf-svg" id="nf-trend-svg" viewBox="0 0 760 168" role="img" aria-label="Sintel clean EPE of RAFT-small, RAPIDFlow with 12 and 1 iterations, IRR-PWC and NibbleFlow in FP32, with 4-bit weights and a linear output layer, and with 4-bit weights and SEM"></svg>
<figcaption>With 4-bit weights, the linear output layer loses much of each network's accuracy, and <strong class="sem">SEM</strong> reduces the 4-bit error of every network.</figcaption>
</figure>

<style>
:root { --nf-f32: #3b68b0; --nf-on-sem: #ffffff; }
:root[data-theme="dark"] { --nf-f32: #6f9be0; --nf-on-sem: #0f2a14; }
.content.page-content .nf-trend { margin: -3.6rem 0 2rem; }   /* sits close under the teaser caption */
.nf-trend-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.3rem 1rem; margin-bottom: 0.3rem; }
.nf-trend-title { font-family: var(--pp-font-heading); font-weight: 800; font-size: 1rem; color: var(--pp-ink); }
.nf-trend-legend { margin: 0; }
</style>

<script>
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("nf-trend-svg"); if (!svg) return;
  /* Sintel clean EPE (paper, Fig. 1 and Table I): FP32, 4-bit linear, 4-bit SEM */
  var D = [
    ["RAFT-small", "0.99M", [2.84, 17.83, 8.79]],
    ["RAPIDFlow", "12 iter., 1.65M", [2.57, 4.85, 3.27]],
    ["RAPIDFlow", "1 iter., 1.65M", [5.32, 9.73, 5.84]],
    ["IRR-PWC", "3.35M", [2.94, 5.72, 4.43]],
    ["NibbleFlow", "0.51M", [3.88, 12.75, 4.76]]
  ];
  var COL = ["var(--nf-f32)", "var(--rb-lin-bottom)", "var(--sem)"];
  var TXT = ["var(--nf-f32)", "var(--rb-lin-text)", "var(--rb-sem-text)"];
  var MAX = 18;
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function draw() {                         /* one row per network: FP32 dot, and an arrow from 4-bit linear to 4-bit SEM */
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var narrow = (svg.clientWidth || svg.parentNode.clientWidth || 760) < 560;
    var W = narrow ? 380 : 760, L = narrow ? 92 : 150, R = narrow ? 78 : 140, top = 4, rh = narrow ? 30 : 30, n = D.length;
    var H = top + n * rh + 24;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var sx = function (v) { return L + (W - L - R) * v / MAX; };
    for (var t = 0; t <= MAX; t += (narrow ? 6 : 3)) {
      el("line", { x1: sx(t), x2: sx(t), y1: top, y2: H - 20, class: "tf-gridline" }, svg);
      el("text", { x: sx(t), y: H - 6, "text-anchor": "middle", "font-size": 11, class: "tf-muted" }, svg, t);
    }
    D.forEach(function (d, i) {
      var y = top + i * rh + rh / 2, ours = d[0] === "NibbleFlow", f = d[2][0], a = d[2][1], m = d[2][2];
      if (ours) el("rect", { x: 2, y: y - rh / 2 + 1, width: W - 4, height: rh - 2, rx: 8, fill: "var(--sem)", "fill-opacity": 0.09 }, svg);
      var nm = el("text", { x: L - 12, y: y + 4.5, "text-anchor": "end", "font-size": narrow ? 12 : 13.5, "font-weight": 800, style: ours ? "fill:var(--rb-sem-text)" : "" }, svg, d[0]);
      if (d[1].indexOf("iter") >= 0) el("tspan", { "font-weight": 400, class: "tf-muted" }, nm, narrow ? "-" + d[1].split(" ")[0] : " (" + d[1].split(",")[0] + ")");
      /* the arrow: a wide translucent band from linear to SEM, a line and an explicit head touching the SEM dot */
      var hx = sx(m) + 8, room = (sx(a) - 7) - hx, hl = Math.min(narrow ? 7 : 8, room), hw = 0.6 * hl;
      el("line", { x1: sx(a), x2: sx(m), y1: y, y2: y, style: "stroke:var(--sem)", "stroke-opacity": 0.16, "stroke-width": narrow ? 7 : 8, "stroke-linecap": "round" }, svg);
      if (room > hl + 2) el("line", { x1: sx(a) - 7, x2: hx + hl - 1, y1: y, y2: y, style: "stroke:var(--sem)", "stroke-width": 2 }, svg);
      if (hl >= 5) el("polygon", { points: hx + "," + y + " " + (hx + hl) + "," + (y - hw) + " " + (hx + hl) + "," + (y + hw), style: "fill:var(--sem)" }, svg);
      var c0 = el("circle", { cx: sx(f), cy: y, r: 5.5, style: "fill:var(--nf-f32)" }, svg); el("title", {}, c0, d[0] + " FP32: " + f.toFixed(2));
      var c1 = el("circle", { cx: sx(a), cy: y, r: 6, style: "fill:var(--rb-lin-bottom)" }, svg); el("title", {}, c1, d[0] + " 4-bit, linear: " + a.toFixed(2));
      var c2 = el("circle", { cx: sx(m), cy: y, r: 6.5, style: "fill:var(--sem)", stroke: "var(--pp-surface)", "stroke-width": 1.5 }, svg); el("title", {}, c2, d[0] + " 4-bit, SEM: " + m.toFixed(2));
      var tx = el("text", { x: W - R + 12, y: y + 4.5, "font-size": narrow ? 11 : 12.5 }, svg);
      if (!narrow) el("tspan", { style: "fill:var(--nf-f32)", "font-weight": 600 }, tx, f.toFixed(2) + "   ");
      el("tspan", { style: "fill:var(--rb-lin-text)", "font-weight": 600 }, tx, a.toFixed(2));
      el("tspan", { class: "tf-muted" }, tx, " → ");
      el("tspan", { style: "fill:var(--rb-sem-text)", "font-weight": 800 }, tx, m.toFixed(2));
    });
    el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", "font-size": 11, class: "tf-muted", dx: (W - L - R) / 2 + 26 }, svg, narrow ? "" : "EPE");
  }
  draw();
  var narrow = window.innerWidth < 640, t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () { var n = window.innerWidth < 640; if (n !== narrow) { narrow = n; draw(); } }, 150);
  });
})();
</script>

<div class="nf-facts">
<div class="nf-fact">
<span class="nf-fact-kicker">4-Bit Error Reduction</span>
<span class="nf-fact-num">86<small>%</small></span>
<span class="nf-fact-viz" aria-hidden="true">
<span class="nf-fbar is-lin" style="--w: 100%"><span>Linear output</span><span>+4.41</span><i></i></span>
<span class="nf-fbar is-ours" style="--w: 13.8%"><span>SEM</span><span>+0.61</span><i></i></span>
</span>
<span class="nf-fact-text">EPE that 4-bit weights add to RAPIDFlow-it1 on Sintel clean.</span>
</div>
<div class="nf-fact">
<span class="nf-fact-kicker">Parameters</span>
<span class="nf-fact-num">0.51<small>M</small></span>
<span class="nf-fact-viz" aria-hidden="true">
<span class="nf-fbar" style="--w: 100%"><span>EdgeFlowNet</span><span>2.75M</span><i></i></span>
<span class="nf-fbar is-ours" style="--w: 18.5%"><span>NibbleFlow</span><span>0.51M</span><i></i></span>
</span>
<span class="nf-fact-text">5.4× fewer, with 86% of the weights in 4 bits.</span>
</div>
<div class="nf-fact">
<span class="nf-fact-kicker">Sintel Error on Hailo-8</span>
<span class="nf-fact-num">−45<small>%</small></span>
<span class="nf-fact-viz" aria-hidden="true">
<span class="nf-fbar" style="--w: 100%"><span>EdgeFlowNet</span><span>8.65</span><i></i></span>
<span class="nf-fbar is-ours" style="--w: 55.0%"><span>NibbleFlow</span><span>4.76</span><i></i></span>
</span>
<span class="nf-fact-text">INT4 EPE on Sintel clean, against the best deployable baseline.</span>
</div>
<div class="nf-fact">
<span class="nf-fact-kicker">FP32 to INT4</span>
<span class="nf-fact-num">&lt;1<small>px</small></span>
<span class="nf-fact-viz" aria-hidden="true">
<span class="nf-fbar" style="--w: 81.5%"><span>FP32</span><span>3.88</span><i></i></span>
<span class="nf-fbar is-ours" style="--w: 100%"><span>INT4 on Hailo-8</span><span>4.76</span><i></i></span>
</span>
<span class="nf-fact-text">EPE lost by NibbleFlow on Sintel clean.</span>
</div>
</div>

{# Previous stat cards, hidden for now. Remove this comment wrapper to show them again.
<div class="stat-strip">
  <div class="stat-card"><span class="stat-value"><small>up to </small>86%</span><span class="stat-label">of the error that 4-bit weights add, removed by SEM</span></div>
  <div class="stat-card"><span class="stat-value">0.51<small>M</small></span><span class="stat-label">parameters, with 86% of the weights in 4 bits</span></div>
  <div class="stat-card"><span class="stat-value"><small>up to </small>45%</span><span class="stat-label">lower Sintel error than the best deployable baseline</span></div>
  <div class="stat-card"><span class="stat-value">&lt;1<small> px</small></span><span class="stat-label">of EPE lost to the FP32 version on Sintel</span></div>
</div>
#}

## Abstract

Accurate optical flow relies on iterative refinement, yet the edge accelerators that small robots and other devices on batteries carry execute only static integer graphs and often leave just 4 bits per weight. Under this constraint, iterative networks lose much of their accuracy, and the networks designed for these chips are far less accurate to begin with. We trace this loss to a single layer, the linear output of the update block. Refinement needs steps whose sizes differ by more than a factor of one hundred, but a linear output represents them like a fixed point number. The rounding error of its weights therefore adds the same error to every update, however small, and this error accumulates over the iterations. We introduce <strong class="sem">SEM</strong>, an output layer that instead predicts each flow update as a floating point number with a <strong class="sem">S</strong>ign, an <strong class="sem">E</strong>xponent and a <strong class="sem">M</strong>antissa. A rounding error then perturbs each update only in proportion to its size, while every output remains bounded and easy to quantize. Replacing only the output layer of existing networks such as RAFT-small and RAPIDFlow preserves their floating point accuracy and removes up to 86% of the error that 4-bit weights add. Built around SEM, NibbleFlow has only 0.51M parameters and runs on a Hailo-8 with most of its weights in 4 bits. It loses less than one pixel of EPE to its floating point version and cuts the Sintel error of the best deployable baseline by up to 45%, with 5.4× fewer parameters.

## Motivation

<style>
.nf-mot{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch;gap:.5rem;margin:1.2rem 0 1rem}
.nf-mot-card{padding:.9rem 1rem;border:1px solid var(--pp-border);border-radius:12px;background:var(--pp-surface)}
.nf-mot-k{display:block;font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--pp-muted);margin-bottom:.3rem}
.nf-mot-h{display:block;font-weight:800;font-size:1.05rem;line-height:1.3;margin-bottom:.35rem}
.nf-mot-card p{margin:0;font-size:.92rem;line-height:1.5}
.nf-mot-arrow{align-self:center;display:flex;align-items:center;justify-content:center;color:var(--pp-gold)}.nf-mot-arrow svg{display:block;width:34px;height:20px}
.nf-mot-goal{padding:.85rem 1.1rem;font-size:1.15rem;border:2px solid var(--pp-gold);border-radius:12px;background:var(--pp-gold-tint);color:var(--pp-ink);font-weight:700;text-align:center}
@media (max-width:760px){.nf-mot{grid-template-columns:1fr}.nf-mot-arrow{transform:rotate(90deg);justify-self:center}}
</style>

{# Optical flow underpins visual odometry, tracking and navigation, and its accuracy comes from **iterative refinement**. #}

<div class="nf-mot">
<div class="nf-mot-card"><span class="nf-mot-k">The method</span><span class="nf-mot-h">Iterative Refinement</span><p>Gives the most accurate optical flow, for odometry, tracking and navigation.</p></div>
<div class="nf-mot-arrow" aria-hidden="true"><svg viewBox="0 0 34 20"><path d="M2 10H24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M21 3.5 32 10 21 16.5Z" fill="currentColor"/></svg></div>
<div class="nf-mot-card"><span class="nf-mot-k">The hardware</span><span class="nf-mot-h">Edge AI Accelerators</span><p>Small robots use chips such as the Hailo-8: a static integer graph, with all weights on chip, often at 4 bits.</p></div>
{# Separate hardware and constraint cards, hidden for now.
<div class="nf-mot-card"><span class="nf-mot-k">The hardware</span><span class="nf-mot-h">Edge AI Accelerators</span><p>Small robots use chips such as the Hailo-8, which run only a static integer graph.</p></div>
<div class="nf-mot-arrow" aria-hidden="true"><svg viewBox="0 0 34 20"><path d="M2 10H24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M21 3.5 32 10 21 16.5Z" fill="currentColor"/></svg></div>
<div class="nf-mot-card"><span class="nf-mot-k">The constraint</span><span class="nf-mot-h">4-Bit Weights</span><p>All weights must fit in the small on-chip memory, often at 4 bits.</p></div>
#}
<div class="nf-mot-arrow" aria-hidden="true"><svg viewBox="0 0 34 20"><path d="M2 10H24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M21 3.5 32 10 21 16.5Z" fill="currentColor"/></svg></div>
<div class="nf-mot-card"><span class="nf-mot-k">The gap</span><span class="nf-mot-h">Accuracy Lost at 4 Bits</span><p>Iterative networks degrade sharply at 4 bits, and current edge networks offer no accurate alternative.</p></div>
</div>

<div class="nf-mot-goal">Our goal: <span style="color:var(--pp-gold-text)">accurate iterative optical flow with 4-bit weights</span>.</div>

{# Paragraph version, hidden for now. Remove this comment wrapper to show it again.
Optical flow underpins visual odometry, tracking and navigation, and its accuracy today comes from iterative refinement. Small robots, however, run on edge AI accelerators such as the Hailo-8, which execute only a static integer graph. These chips keep all weights in their limited on-chip memory, so the weights often have to be quantized to **4 bits**. At 4 bits, iterative flow networks lose much of their accuracy, while the networks designed for these chips are far less accurate to begin with. **Our goal is a refinement method that is robust to 4-bit quantization, so that accurate and efficient iterative flow networks can be deployed on these chips.**
#}

{# Previous text, hidden for now. Remove this comment wrapper to show it again.
Optical flow underpins visual odometry, structure from motion, tracking and navigation, and its accuracy today is driven by iterative refinement, in which an update block repeatedly corrects the current estimate. These methods run in floating point on desktop GPUs, whereas small robots and other battery-powered devices rely on edge AI accelerators such as the Hailo-8 and the Coral Edge TPU, which deliver several TOPS within a few watts.

This efficiency comes at a price, since these accelerators execute only a **static graph with integer weights** and keep all weights in the memory on the chip, which often leaves **only 4 bits per weight**. Under such quantization, iterative flow networks lose much of their accuracy, while the networks that were designed for these chips are far less accurate to begin with. As a result, accurate optical flow has remained out of reach on the very hardware that needs it.
#}

## Architecture

{# Previous caption: **(a)** No warp: each level correlates along fixed directions, and the flow is refined coarse to fine from zero. **(b)** One SEM update block, shared across the levels except its first layer. #}
<div class="nf-paper">
{% figure src="static/images/architecture.svg", alt="NibbleFlow architecture: features at 1/8, 1/16 and 1/32 are correlated along fixed directions without warping, and one shared SEM update block refines the flow coarse to fine", caption="**(a)** No warp: fixed-direction correlation, coarse to fine from zero. **(b)** Shared SEM update block across levels, except its first layer. Click to enlarge." %}
</div>

<style>
.content .nf-paper .media-figure img,
.content .nf-paper .media-figure video {
  box-sizing: border-box;
  padding: clamp(6px, 1.5vw, 16px);
  background: #ffffff;
  border: 1px solid var(--pp-border);
  border-radius: var(--pp-radius-lg);
  box-shadow: 0 12px 34px var(--pp-shadow);
}
.content .nf-paper img[src$=".svg"] { cursor: zoom-in; }
.nf-lightbox { position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center;
  padding: 2vh 2vw; background: rgba(10, 10, 8, 0.86); cursor: zoom-out; overflow: auto; }
.nf-lightbox img { width: min(96vw, 2400px); max-width: none; height: auto; max-height: none; background: #ffffff;
  border-radius: 12px; padding: clamp(8px, 1.2vw, 20px); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5); }
.nf-lightbox-close { position: fixed; top: 14px; right: 18px; width: 44px; height: 44px; border: 0; border-radius: 50%;
  background: rgba(255, 255, 255, 0.92); color: #1d1e00; font-size: 26px; line-height: 44px; cursor: pointer; }
</style>

<script>
/* the architecture figure is a vector image: a click shows it at the full width of the screen, in place */
document.querySelectorAll('.nf-paper img[src$=".svg"]').forEach(function (img) {
  img.title = "Enlarge";
  img.addEventListener("click", function () {
    var box = document.createElement("div"), big = document.createElement("img"), x = document.createElement("button");
    box.className = "nf-lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", img.alt);
    big.src = img.src; big.alt = img.alt;
    x.className = "nf-lightbox-close"; x.type = "button"; x.setAttribute("aria-label", "Close"); x.textContent = "\u00D7";
    box.appendChild(big); box.appendChild(x); document.body.appendChild(box);
    var over = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    function close() { box.remove(); document.documentElement.style.overflow = over; document.removeEventListener("keydown", key); }
    function key(e) { if (e.key === "Escape") close(); }
    box.addEventListener("click", close); document.addEventListener("keydown", key); x.focus();
  });
});
</script>

{# Hidden for now.
NibbleFlow compiles to **a single static graph** and runs on a Hailo-8 with **86% of its weights in 4 bits**.
#}

{# Longer text, hidden for now.
NibbleFlow compiles to **a single static graph** and runs on a Hailo-8 with **0.51M parameters** and **86% of its weights in 4 bits**. It is quantized with the Hailo compiler and its quantization-aware fine-tuning, which uses no Sintel data.
#}

{# Previous caption and text, hidden for now. Remove this comment wrapper to show them again.
{% figure src="static/images/architecture.png", alt="NibbleFlow architecture: features at 1/8, 1/16 and 1/32 are correlated along fixed directions without warping, and one shared SEM update block refines the flow coarse to fine", caption="**(a)** Features at 1/8, 1/16 and 1/32 are correlated along fixed directions, so nothing is warped, and the flow is refined coarse to fine from zero. **(b)** The SEM update block predicts each step as the product of a sign, an exponent and a mantissa." %}

We build a network around SEM that an edge accelerator can run as **a single static graph**. Without a warp, each level correlates the two frames only along a few directions through each pixel, eight directions at 1/32, six at 1/16 and four at 1/8, and all three levels use **a single SEM update block** of width 96. NibbleFlow has **0.51M parameters** and runs on a Hailo-8 with **86% of its weights in 4 bits**. It is quantized with the Hailo compiler and its quantization-aware fine-tuning, which uses no Sintel data.
#}

{# Previous heading: The problem lives in one layer #}
## <span class="sem">SEM</span>: <span class="sem">S</span>ign-<span class="sem">E</span>xponent-<span class="sem">M</span>antissa Refinement

<style>
.nf-duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin:1.3rem 0}
.nf-duo-card{padding:1rem 1.15rem;border:1px solid var(--pp-border);border-radius:12px;background:rgba(207,170,70,.12)}
.nf-duo-card.is-ours{border:2px solid var(--sem);background:rgba(34,112,47,.07)}
.nf-duo-k{display:block;font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--pp-muted)}
.nf-duo-h{display:block;font-weight:800;font-size:1.1rem;margin:.15rem 0 .4rem}
.nf-duo-card.is-ours .nf-duo-h{color:var(--sem)}
.nf-duo-eq{display:block;text-align:center;margin:.1rem 0 .55rem;padding:.15rem 0;overflow-x:auto;overflow-y:hidden}
.nf-duo-card p{margin:0;font-size:.95rem;line-height:1.55}
@media (max-width:768px){.nf-duo{grid-template-columns:1fr}}
</style>

An iterative flow network improves its estimate in **steps**. At every iteration, the last layer of its update block outputs a correction $$\Delta$$, in pixels, that is added to the current flow. These steps differ a lot in size: at the first step of our coarsest level alone, they range from about 0.016 to 2 pixels, a factor of 128.

<div class="nf-duo">
<div class="nf-duo-card"><span class="nf-duo-k">Linear output layer</span><span class="nf-duo-h">Fixed Point Step</span><span class="nf-duo-eq">$$\Delta = \underbrace{g}_{\textsf{layer output}}$$</span><p>The layer outputs the step directly, like a <strong>fixed point</strong> number: it is equally precise in pixels for every step size. With 4-bit weights, rounding adds the same error in pixels to every step. <strong>Small steps are swamped, and the error builds up over the iterations.</strong></p></div>
<div class="nf-duo-card is-ours"><span class="nf-duo-k">SEM (Ours)</span><span class="nf-duo-h">Floating Point Step</span><span class="nf-duo-eq">$$\Delta = \underbrace{\tanh(a)}_{\textsf{sign}}\cdot\underbrace{E\vphantom{(a)}}_{\textsf{exponent}}\cdot\underbrace{2\sigma(b)}_{\textsf{mantissa}}$$</span><p>The layer outputs the step like a <strong>floating point</strong> number, in three parts: a sign, between −1 and 1, that gives the direction of the step and can shrink it to zero; an exponent that selects its order of magnitude, as a weighted mix of the powers of two from 2<sup>−6</sup> to 2<sup>1</sup> pixels; and a mantissa, between 0 and 2, that refines it continuously. <strong>A rounding error then changes each step only in proportion to its size, so small steps stay accurate.</strong></p></div>
</div>

{# Paragraph version, hidden for now.
Refinement needs steps of very different sizes: the first iterations cover most of the motion, the last ones only polish it. At the first step of our coarsest level alone, they span **seven octaves**, from $$2^{-6}$$ to $$2^{1}$$ pixels.
#}

{# Longer text, hidden for now.
Refinement asks one output layer for steps of very different sizes. The first iterations must cover most of the motion, while the last ones only polish it. At the first step of our coarsest level alone, the needed steps span **seven octaves**, from $$2^{-6}$$ to $$2^{1}$$ pixels.
#}

{# Paragraph version, hidden for now.
A linear output layer represents a step the way a **fixed point** number represents a value: its absolute error sets the smallest step it can output accurately, and its largest output sets the largest step, so the range of accurate steps has a fixed width.
#}

{# Longer text, hidden for now.
A standard linear output head represents a step the way a **fixed point** number represents a value. Its error is absolute, so this error decides the smallest step the head can take accurately, while the largest value of the last layer decides the largest one. The window of accurate steps therefore has a fixed width.
#}


{# Previous heading: SEM: a floating point step (now merged into the section above) #}

{# Paragraph version, hidden for now.
A floating point number escapes this limit because it stores the order of magnitude separately from the significant digits. SEM lets the update block do the same. For each flow component, it predicts a sign logit $$a$$, exponent logits $$\boldsymbol{\ell}$$ over powers of two, and a mantissa logit $$b$$, and the step is their product:

$$
\begin{gathered}
\Delta = \tanh(a)\cdot E \cdot 2\sigma(b), \\
E = \sum_{k=k_{\min}}^{k_{\max}} \pi_k\, 2^{k}, \qquad \boldsymbol{\pi} = \mathrm{softmax}(\boldsymbol{\ell})
\end{gathered}
$$

Because the step is a product, the outputs set its **logarithm**, so an error in them is a **relative** error: a step of $$2^{-6}$$ pixels and one of $$2^{2}$$ pixels are equally precise.
#}

<figure class="tf-widget nf-step" id="nf-step-widget">
<div class="nf-step-head"><label for="nf-step-range">Drag to Choose a Step Size</label><output id="nf-step-out">0.021 px</output></div>
<svg class="tf-svg" id="nf-step-svg" viewBox="0 0 640 206" role="img" aria-label="Two rulers with 16 values each on a log scale of step size: a fixed point ruler with evenly spaced values from 0.25 to 1.75 pixels, and a floating point ruler with the powers of two from 2 to the minus 6 to 2 pixels, with a draggable needed step rounded to the nearest value of each"></svg>
<input class="nf-step-range" type="range" id="nf-step-range" min="-7" max="1.5" step="0.02" value="-5.6" aria-label="Needed step, log2 of pixels">
<div class="tf-readout nf-step-read" id="nf-step-read"></div>
<figcaption><strong>An analogy with 16 values each.</strong> A fixed point ruler spaces its values evenly, so it is precise for large steps but rounds every step below 0.125 px to zero. A floating point ruler spaces them by powers of two, so every step from 2<sup>−6</sup> to 2<sup>1</sup> px keeps the same relative precision; SEM's mantissa then refines the step between these values. In the trained networks, at the first step of the 1/32 level, the linear update covers 0.013 to 0.66 px and SEM 0.008 to 1.07 px.</figcaption>
</figure>

<style>
.nf-step-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; margin-bottom: 0.2rem; }
.nf-step-head label { font-family: var(--pp-font-heading); font-size: 1rem; font-weight: 800; color: var(--pp-ink); }
.nf-step-head output { white-space: nowrap; font: 800 1.4rem/1 var(--pp-font-heading); font-variant-numeric: tabular-nums; color: var(--pp-ink); }
#nf-step-svg { touch-action: none; cursor: ew-resize; user-select: none; -webkit-user-select: none; }
.nf-step-range { display: block; width: 100%; margin: 0.1rem 0 0; accent-color: var(--sem); }
.nf-step-read { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.nf-step-read div { border-width: 2px; }
.nf-step-read .is-ok { border-color: var(--sem); }
.nf-step-read .is-mid { border-color: var(--pp-border); }
.nf-step-read .is-bad { border-color: var(--rb-lin-bottom); }
.nf-step-read b { font-size: 1.1rem; }
.nf-step-read .is-ok b { color: var(--rb-sem-text); }
.nf-step-read .is-bad b { color: var(--rb-lin-text); }
.nf-step-read span { font-size: 0.88rem; }
@media (max-width: 520px) { .nf-step-read { grid-template-columns: minmax(0, 1fr); } }
</style>

<script>
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("nf-step-svg"); if (!svg) return;
  var range = document.getElementById("nf-step-range"), out = document.getElementById("nf-step-out"), read = document.getElementById("nf-step-read");
  /* An analogy, as in the paper (Sec. III): the same 16 values as a fixed point and as a floating point number.
     Fixed point: -2 to 1.75 px in steps of 0.25 px, so the positive values are 0, 0.25, ..., 1.75 px.
     Floating point: a sign and NibbleFlow's 8 exponents, 2^-6 to 2^1 px (paper: k from -6 to 1). */
  var FIX = [0]; for (var i = 1; i <= 7; i++) FIX.push(0.25 * i);
  var FLT = []; for (var e = -6; e <= 1; e++) FLT.push(Math.pow(2, e));
  var K0 = -7, K1 = 1.5;                     /* axis: 2^-7 to 2^1.5 px */
  var NEED = [-6, 1];                        /* steps refinement needs at the first step of the 1/32 level (paper) */
  var k = +range.value, g = null, els = {};

  function el(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var at in attrs) n.setAttribute(at, attrs[at]);
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function lg(v) { return Math.log(v) / Math.LN2; }
  function fmt(v) { return v === 0 ? "0" : v >= 0.1 ? v.toFixed(2).replace(/\.?0+$/, "") : v >= 0.01 ? v.toFixed(3) : v.toFixed(4); }
  function nearest(vals, s) { var best = vals[0]; vals.forEach(function (v) { if (Math.abs(v - s) < Math.abs(best - s)) best = v; }); return best; }

  function build() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var narrow = (svg.clientWidth || svg.parentNode.clientWidth || 640) < 520;
    var W = narrow ? 380 : 640, L = narrow ? 40 : 54, R = 14, fs = narrow ? 11.5 : 13;
    var Y1 = 50, Y2 = 124, AX = 168, H = AX + 38;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var sx = function (kk) { return L + (W - L - R) * (kk - K0) / (K1 - K0); };
    var zx = L - (narrow ? 22 : 30);           /* where zero sits, left of the log axis */
    g = { W: W, L: L, R: R, sx: sx, zx: zx, Y1: Y1, Y2: Y2 };
    /* steps refinement needs */
    el("rect", { x: sx(NEED[0]), y: 16, width: sx(NEED[1]) - sx(NEED[0]), height: AX - 16, rx: 8, fill: "var(--pp-gold-tint)" }, svg);
    el("text", { x: (sx(NEED[0]) + sx(NEED[1])) / 2, y: AX - 8, "text-anchor": "middle", "font-size": fs - 1.5, class: "tf-muted" }, svg,
       narrow ? "Steps Refinement Needs" : "Steps Refinement Needs, 2\u207B\u2076 to 2\u00B9 px");
    /* the two rulers */
    [[Y1, "Fixed Point", "Linear Output Layer", FIX, "var(--rb-lin-bottom)", "var(--rb-lin-text)"],
     [Y2, "Floating Point", "SEM (Ours)", FLT, "var(--sem)", "var(--rb-sem-text)"]].forEach(function (r) {
      var y = r[0];
      var ttl = el("text", { x: zx - 6, y: y - 21, "font-size": fs + 1, "font-weight": 800, style: "fill:" + r[5] }, svg, r[1]);
      el("tspan", { "font-size": fs - 1, "font-weight": 400, class: "tf-muted" }, ttl, narrow ? (y === Y1 ? "  Linear" : "  SEM") : "   " + r[2] + ", 16 Values");
      el("line", { x1: zx, x2: W - R, y1: y, y2: y, stroke: "var(--pp-border)", "stroke-width": 3, "stroke-linecap": "round" }, svg);
      r[3].forEach(function (v) {
        var x = v === 0 ? zx : sx(lg(v));
        el("line", { x1: x, x2: x, y1: y - 9, y2: y + 9, style: "stroke:" + r[4], "stroke-width": 3, "stroke-linecap": "round" }, svg);
      });
      el("text", { x: zx, y: y + 24, "text-anchor": "middle", "font-size": fs - 1.5, class: "tf-muted" }, svg, r[3][0] === 0 ? "0" : "");
    });
    /* fixed point: everything below 0.125 px rounds to zero */
    var x125 = sx(lg(0.125));
    el("rect", { x: zx, y: Y1 - 13, width: x125 - zx, height: 26, rx: 6, fill: "var(--rb-lin-bottom)", "fill-opacity": 0.12 }, svg);
    el("text", { x: (zx + x125) / 2, y: Y1 + 26, "text-anchor": "middle", "font-size": fs - 1, "font-weight": 700, style: "fill:var(--rb-lin-text)" }, svg, "Rounds to 0");
    /* step axis */
    for (var t = -6; t <= 1; t++) {
      var lbl = t >= 0 ? String(Math.pow(2, t)) : (narrow && t % 2 ? "" : "2" + "\u207B" + "\u2070\u00B9\u00B2\u00B3\u2074\u2075\u2076".charAt(-t));
      el("line", { x1: sx(t), x2: sx(t), y1: AX - 4, y2: AX + 2, stroke: "var(--pp-border)", "stroke-width": 1.5 }, svg);
      el("text", { x: sx(t), y: AX + 17, "text-anchor": "middle", "font-size": fs, class: "tf-muted" }, svg, lbl);
    }
    el("text", { x: (L + W - R) / 2, y: AX + 35, "text-anchor": "middle", "font-size": fs, "font-weight": 700 }, svg, "Step Size (px, Log Scale)");
    /* the needed step, and where each ruler rounds it */
    els.line = el("line", { y1: Y1 - 13, y2: Y1 + 13, stroke: "var(--pp-ink)", "stroke-width": 1.5, "stroke-dasharray": "4 3", "stroke-opacity": 0.75 }, svg);
    els.line2 = el("line", { y1: Y2 - 13, y2: AX, stroke: "var(--pp-ink)", "stroke-width": 1.5, "stroke-dasharray": "4 3", "stroke-opacity": 0.75 }, svg);
    els.arrL = el("line", { y1: Y1, y2: Y1, style: "stroke:var(--rb-lin-text)", "stroke-width": 3 }, svg);
    els.arrS = el("line", { y1: Y2, y2: Y2, style: "stroke:var(--rb-sem-text)", "stroke-width": 3 }, svg);
    els.dotL = el("circle", { cy: Y1, r: 8, fill: "var(--pp-surface)", style: "stroke:var(--rb-lin-bottom)", "stroke-width": 4 }, svg);
    els.dotS = el("circle", { cy: Y2, r: 8, fill: "var(--pp-surface)", style: "stroke:var(--sem)", "stroke-width": 4 }, svg);
    els.needL = el("circle", { cy: Y1, r: 4, fill: "var(--pp-ink)" }, svg);
    els.needS = el("circle", { cy: Y2, r: 4, fill: "var(--pp-ink)" }, svg);
    els.knob = el("circle", { cy: AX, r: 8, fill: "var(--pp-gold)", stroke: "var(--pp-surface)", "stroke-width": 3 }, svg);
    draw();
  }

  function card(name, s, v) {
    var rel = Math.abs(v - s) / s, pct = Math.round(100 * rel);
    var cls = rel >= 0.5 ? "is-bad" : rel <= 0.35 ? "is-ok" : "is-mid";
    var t = v === 0 ? "Rounds to 0" : "Rounds to " + fmt(v) + " px";
    return "<div class=\"" + cls + "\"><b>" + name + ": " + t + "</b><span>" + (v === 0 ? "the step is lost, 100% error" : pct + "% error relative to the step") + "</span></div>";
  }

  function draw() {
    var s = Math.pow(2, k), xm = g.sx(k);
    var vF = nearest(FIX, s), vS = nearest(FLT, s);
    var xF = vF === 0 ? g.zx : g.sx(lg(vF)), xS = g.sx(lg(vS));
    els.line.setAttribute("x1", xm); els.line.setAttribute("x2", xm); els.knob.setAttribute("cx", xm);
    els.line2.setAttribute("x1", xm); els.line2.setAttribute("x2", xm);
    els.needL.setAttribute("cx", xm); els.needS.setAttribute("cx", xm);
    els.dotL.setAttribute("cx", xF); els.dotS.setAttribute("cx", xS);
    els.arrL.setAttribute("x1", xm); els.arrL.setAttribute("x2", xF);
    els.arrS.setAttribute("x1", xm); els.arrS.setAttribute("x2", xS);
    out.textContent = fmt(s) + " px";
    range.value = k.toFixed(2);
    read.innerHTML = card("Fixed Point", s, vF) + card("Floating Point", s, vS);
  }

  function fromPointer(ev) {
    var box = svg.getBoundingClientRect(), x = (ev.clientX - box.left) * g.W / box.width;
    k = Math.max(K0, Math.min(K1, K0 + (K1 - K0) * (x - g.L) / (g.W - g.L - g.R)));
    draw();
  }
  var dragging = false;
  svg.addEventListener("pointerdown", function (ev) { dragging = true; svg.setPointerCapture(ev.pointerId); fromPointer(ev); stopIntro(); });
  svg.addEventListener("pointermove", function (ev) { if (dragging) fromPointer(ev); });
  svg.addEventListener("pointerup", function () { dragging = false; });
  svg.addEventListener("pointercancel", function () { dragging = false; });
  range.addEventListener("input", function () { k = +range.value; draw(); stopIntro(); });

  /* one slow sweep up to 2^1.3 px, down to 2^-6.8 px and back when the rulers first scroll into view */
  var intro = null;
  function stopIntro() { if (intro) { cancelAnimationFrame(intro); intro = null; } }
  function sweep() {
    var t0 = null, k0 = k, dur = 6000;
    function f(ts) {
      if (t0 === null) t0 = ts;
      var u = Math.min(1, (ts - t0) / dur), P = [[0, k0], [0.25, 1.3], [0.75, -6.8], [1, k0]], j = u < 0.25 ? 0 : u < 0.75 ? 1 : 2;
      var ph = (u - P[j][0]) / (P[j + 1][0] - P[j][0]), ee = ph < 0.5 ? 2 * ph * ph : 1 - Math.pow(-2 * ph + 2, 2) / 2;
      k = P[j][1] + (P[j + 1][1] - P[j][1]) * ee;
      draw();
      intro = u < 1 ? requestAnimationFrame(f) : null;
    }
    intro = requestAnimationFrame(f);
  }
  build();
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); sweep(); } }, { threshold: 0.6 });
    io.observe(svg);
  }
  var narrowNow = window.innerWidth < 600, rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { var n = window.innerWidth < 600; if (n !== narrowNow) { narrowNow = n; build(); } }, 150);
  });
})();
</script>

{# Static range bars, replaced by the widget above. Remove this comment wrapper to show them again.
<figure class="media-figure range-figure">
<div class="range-bars" role="img" aria-label="Measured range of one step. Linear update, 0.013 to 0.66 pixels, a 49 times range. SEM, 0.008 to 1.07 pixels, a 128 times range.">
<div class="rb-name">Linear</div>
<div class="rb-track rb-linear" style="--lo:-6.3;--hi:-0.6"><span class="rb-end rb-end-a">0.013 px</span><div class="rb-bar"><span>49× Range</span></div><span class="rb-end rb-end-b">0.66 px</span></div>
<div class="rb-name rb-name-sem">SEM (Ours)</div>
<div class="rb-track rb-sem" style="--lo:-6.9;--hi:0.1"><span class="rb-end rb-end-a">0.008 px</span><div class="rb-bar"><span>128× Range</span></div><span class="rb-end rb-end-b">1.07 px</span></div>
</div>
<figcaption><strong>Measured range of one step</strong> at the first step of the 1/32 level.</figcaption>
{ # Previous caption: <figcaption><strong>Measured dynamic range of one step.</strong> At the first step of the 1/32 level, the linear update saturates below one pixel and covers only 5.6 octaves, a 49× range of step sizes, whereas SEM follows the needed step from 2<sup>−6.9</sup> to 2<sup>0.1</sup> pixels, 7.0 octaves or a 128× range, which matches the span of its exponents.</figcaption> # }
</figure>
#}

{# Longer text, hidden for now.
Taking the logarithm turns the product into a sum, so the network's outputs set the **logarithm** of the step. An error in them becomes a **relative** error of the step, and a step of $$2^{-6}$$ pixels and a step of $$2^{2}$$ pixels are taken with the same relative precision.
#}

{# Key-idea box, hidden for now.
<div class="key-idea"><strong>Why it suits integer hardware.</strong> Every output lies in a fixed interval and quantizes to 8 bits with a static scale; decoding needs only a softmax, a 1×1 convolution and elementwise products, all of which edge accelerators support.</div>
#}

{# Longer text, hidden for now.
<div class="key-idea"><strong>Why it suits integer hardware.</strong> Every predicted quantity lies in a fixed interval, $$\tanh(a)\in(-1,1)$$, $$\boldsymbol{\pi}\in[0,1]^K$$ and $$2\sigma(b)\in(0,2)$$, so each quantizes to 8 bits with a static scale. Decoding needs only a softmax, a fixed 1×1 convolution with weights $$2^k$$ and two elementwise products, all of which edge accelerators support.</div>
#}

{# Hidden for now: the SEM-in-existing-networks section shows this.
SEM drops into **any network that refines its flow by increments**: swap its linear output layer, then train as usual.
#}

<div id="compare"></div>

## Qualitative Results

Pick a scene and a network from Fig. 3 of the paper and drag the slider. The right side is the network in INT4 with SEM; the left side is the same network in INT4 with its linear output layer, in FP32, or the ground truth.

<figure class="tf-widget tf-explorer" id="nf-explorer">
<div class="tf-controls">
<div class="tf-group" id="nf-ex-scenes"><span class="tf-group-label">Scene</span></div>
</div>
<div class="tf-controls">
<div class="tf-group" id="nf-ex-nets"><span class="tf-group-label">Network</span></div>
<div class="tf-group" id="nf-ex-left"><span class="tf-group-label">Left Side</span></div>
</div>
<div class="tf-ex-pair"><figure class="media-figure compare-figure"><div class="compare" id="nf-ex-compare"><img class="compare-after" id="nf-ex-after" src="/research/NibbleFlow/static/images/explorer/clean2_nibble_sem.jpg" alt="NibbleFlow, INT4 with SEM"><img class="compare-before" id="nf-ex-before" src="/research/NibbleFlow/static/images/explorer/clean2_nibble_lin.jpg" alt="NibbleFlow, INT4 with the linear output layer"><div class="compare-handle" aria-hidden="true"></div><span class="compare-label compare-label-before" id="nf-ex-lbl-before">Linear · 35.02 EPE</span><span class="compare-label compare-label-after" id="nf-ex-lbl-after">SEM · 3.78 EPE</span><input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Comparison slider"></div></figure><figure class="tf-ex-in"><img id="nf-ex-input" src="/research/NibbleFlow/static/images/explorer/clean2_input.jpg" alt="Input frame"><figcaption id="nf-ex-input-cap">Input, Sintel Clean</figcaption></figure></div>
<div class="tf-ex-rest" id="nf-ex-rest"></div>
<div class="tf-readout" id="nf-ex-epe"></div>
<figcaption id="nf-ex-note"></figcaption>
</figure>

<style>
#nf-explorer .compare-label-after { background: var(--rb-sem-bottom); color: #fff; }
#nf-explorer .tf-ex-pair { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 769px) { #nf-explorer .compare-figure { width: 80%; margin: 0 auto; } }
#nf-explorer .tf-ex-in { display: none; }
#nf-explorer .tf-ex-rest { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 600px) { #nf-explorer .tf-ex-rest { grid-template-columns: repeat(2, minmax(0, 1fr)); } #nf-explorer .tf-ex-rest figure:first-child { grid-column: 1 / -1; } }
#nf-ex-epe .is-ours { border: 2px solid var(--sem); }
#nf-ex-epe .is-ours b { color: var(--rb-sem-text); }
#nf-ex-epe .is-lin b { color: var(--rb-lin-text); }
</style>

<script>
(function () {
  "use strict";
  var root = document.getElementById("nf-explorer"); if (!root) return;
  var DIR = "/research/NibbleFlow/static/images/explorer/";
  /* Per-pair EPE of Fig. 3 of the paper: FP32, INT4 with the linear output layer, INT4 with SEM */
  var SC = [
    { key: "clean1", label: "Clean \u00B7 temple_2", cap: "Sintel Clean temple_2", e: { nibble: [0.81, 6.51, 1.41], rapid: [0.61, 3.65, 1.24], raft: [0.68, 15.05, 3.50], irr: [0.62, 1.79, 1.72] } },
    { key: "clean2", label: "Clean \u00B7 ambush_4", cap: "Sintel Clean ambush_4", e: { nibble: [2.77, 35.02, 3.78], rapid: [1.50, 6.84, 2.63], raft: [1.74, 17.60, 8.07], irr: [1.65, 7.78, 4.43] } },
    { key: "final", label: "Final \u00B7 cave_2", cap: "Sintel Final cave_2", e: { nibble: [0.97, 8.46, 1.59], rapid: [0.69, 5.99, 1.28], raft: [0.97, 13.71, 3.30], irr: [0.71, 2.06, 1.58] } },
    { key: "chairs", label: "Chairs \u00B7 03032", cap: "FlyingChairs 03032", e: { nibble: [1.64, 13.06, 2.11], rapid: [0.52, 4.80, 1.14], raft: [0.76, 7.67, 3.39], irr: [0.81, 2.94, 1.65] } }
  ];
  var NETS = [["nibble", "NibbleFlow (Ours)"], ["rapid", "RAPIDFlow"], ["raft", "RAFT-small"], ["irr", "IRR-PWC"]];
  var LEFT = [["lin", "Linear INT4"], ["f32", "FP32"], ["gt", "Ground Truth"]];
  var NAME = {}; NETS.forEach(function (n) { NAME[n[0]] = n[1]; });
  var st = { s: 1, n: "nibble", left: "lin" };

  function press(group, b) { group.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); }); }
  function chips(holder, items, cur, onPick) {
    var bs = items.map(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tf-chip"; b.textContent = it[1];
      b.setAttribute("aria-pressed", it[0] === cur ? "true" : "false");
      b.addEventListener("click", function () { press(bs, b); onPick(it[0]); });
      holder.appendChild(b); return b;
    });
  }
  chips(document.getElementById("nf-ex-scenes"), SC.map(function (s, i) { return [i, s.label]; }), st.s, function (v) { st.s = v; draw(); });
  chips(document.getElementById("nf-ex-nets"), NETS, st.n, function (v) { st.n = v; draw(); });
  chips(document.getElementById("nf-ex-left"), LEFT, st.left, function (v) { st.left = v; draw(); });

  function file(s, k) { return DIR + s.key + "_" + (k === "gt" || k === "input" ? k : st.n + "_" + k) + ".jpg"; }
  function epe(s, k) { return { f32: s.e[st.n][0], lin: s.e[st.n][1], sem: s.e[st.n][2] }[k]; }
  function lbl(s, k) {
    var name = { sem: "SEM", lin: "Linear", f32: "FP32", gt: "Ground Truth" }[k], e = epe(s, k);
    return name + (e === undefined ? "" : " · " + e.toFixed(2) + " EPE");
  }
  var cache = {};
  function preload(s) { ["f32", "lin", "sem", "gt", "input"].forEach(function (k) { var u = file(s, k); if (!cache[u]) { cache[u] = new Image(); cache[u].src = u; } }); }

  function draw() {
    var s = SC[st.s], before = document.getElementById("nf-ex-before"), after = document.getElementById("nf-ex-after");
    before.src = file(s, st.left); before.alt = NAME[st.n] + ", " + lbl(s, st.left);
    after.src = file(s, "sem"); after.alt = NAME[st.n] + ", INT4 with SEM";
    document.getElementById("nf-ex-lbl-before").textContent = lbl(s, st.left);
    document.getElementById("nf-ex-lbl-after").textContent = lbl(s, "sem");
    document.getElementById("nf-ex-input").src = file(s, "input");
    document.getElementById("nf-ex-input-cap").textContent = "Input, " + s.cap;
    /* the input frame and the two views the slider is not showing */
    document.getElementById("nf-ex-rest").innerHTML = [["input", "Input, " + s.cap]].concat(LEFT.filter(function (l) { return l[0] !== st.left; })).map(function (l) {
      var e = epe(s, l[0]);
      return "<figure><img src=\"" + file(s, l[0]) + "\" alt=\"" + l[1] + "\"><figcaption><span>" + (l[0] === "gt" || l[0] === "input" ? l[1] : NAME[st.n] + ", " + l[1]) + "</span>" +
        (e === undefined ? "" : "<b>" + e.toFixed(2) + " EPE</b>") + "</figcaption></figure>";
    }).join("");
    var e = s.e[st.n];
    document.getElementById("nf-ex-epe").innerHTML =
      "<div><b>" + e[0].toFixed(2) + "</b><span>FP32 EPE</span></div>" +
      "<div class=\"is-lin\"><b>" + e[1].toFixed(2) + "</b><span>INT4 EPE, Linear Output Layer</span></div>" +
      "<div class=\"is-ours\"><b>" + e[2].toFixed(2) + "</b><span>INT4 EPE, SEM</span></div>";
    document.getElementById("nf-ex-note").innerHTML = "On this pair, SEM lowers the INT4 error of " + NAME[st.n].replace(" (Ours)", "") + " " +
      (e[1] / e[2]).toFixed(1) + "\u00D7, from " + e[1].toFixed(2) + " to " + e[2].toFixed(2) + " EPE.";
    preload(s);
  }
  draw();
  SC.forEach(function (s, i) { if (i) setTimeout(function () { preload(s); }, 1500 + 400 * i); });
})();
</script>

<div id="results"></div>

## Quantitative Results

### SEM in Existing Networks

We replace only the output layer of three iterative networks with SEM and train both versions identically on FlyingChairs.

{# Longer text, hidden for now.
We replace only the output layer of three iterative networks with SEM and train both versions identically on FlyingChairs. In floating point, RAFT-small and RAPIDFlow lose no accuracy; with 4-bit weights, SEM loses far less.
#}

{# Previous text, hidden for now. Remove this comment wrapper to show it again.
RAFT-small iterates a GRU at a single scale, RAPIDFlow refines from coarse to fine with a shared block, and IRR-PWC refines a feature pyramid with shared weights. In each network, we replace the convolution that regresses the update by the SEM head, with the same exponents for all networks and no tuning, and change nothing else. Both versions are trained from scratch on FlyingChairs with the official settings and the same seed. Replacing the output layer costs no accuracy in RAFT-small and RAPIDFlow in floating point. **The picture changes completely once the weights are quantized to 4 bits.**
#}

{# Table, hidden for now: the chart below shows the same numbers.
| Network | FP32 | INT4, linear | INT4, SEM |
|---|:---:|:---:|:---:|
| RAFT-small | 2.84 | 17.83 | **8.79** |
| RAPIDFlow-it12 | 2.57 | 4.85 | **3.27** |
| RAPIDFlow-it1 | 5.32 | 9.73 | **5.84** |
| IRR-PWC | 2.94 | 5.72 | **4.43** |
#}

{# Previous table note, hidden for now.
<p class="table-note">Sintel clean EPE (lower is better). FP32 is the linear version. INT4 is 4-bit weights with 8-bit activations, simulated with the same quantizer for both versions. Only in IRR-PWC are two layers kept in 8 bits in both versions. With one iteration of RAPIDFlow, 4-bit weights add 4.41 EPE to the linear version and only 0.61 to SEM, which removes 86% of the added error.</p>
#}

{# Key-idea box, hidden for now.
<div class="key-idea"><strong>Where the error comes from.</strong> In RAPIDFlow, the 4-bit weights of the last convolution, the layer that SEM replaces, account for nearly all of the loss of the linear version. SEM lets this layer use 4-bit weights like every other layer.</div>
#}

{# Previous text, hidden for now. Remove this comment wrapper to show it again.
**Attribution of the quantization error.** Quantizing one part of the network at a time locates this loss in a single layer. In RAPIDFlow, the 4-bit weights of the last convolution alone, which is the layer that SEM replaces, account for **nearly all of the loss of the linear version**. Keeping this one layer in 8 bits also rescues the linear version, which then matches SEM. The value of SEM is that its output layer tolerates 4-bit weights like every other layer, so no layer needs special treatment.
#}

<figure class="tf-widget" id="nf-sem-widget">
<div class="tf-controls">
<div class="tf-group"><span class="tf-group-label">Precision</span><button class="tf-chip" type="button" data-sprec="F32" aria-pressed="false">FP32</button><button class="tf-chip" type="button" data-sprec="INT4" aria-pressed="true">INT4: Linear vs SEM</button></div>
<div class="tf-group"><span class="tf-group-label">Metric</span><button class="tf-chip" type="button" data-smetric="0" aria-pressed="true">Sintel Clean</button><button class="tf-chip" type="button" data-smetric="1" aria-pressed="false">Sintel Final</button><button class="tf-chip" type="button" data-smetric="2" aria-pressed="false">FlyingChairs</button></div>
</div>
<div class="tf-legend" id="nf-sem-legend"><span style="--sw:var(--rb-lin-bottom)">INT4, Linear</span><span style="--sw:var(--sem)">INT4, SEM</span><span style="--sw:var(--tf-ref)">FP32 (Tick)</span></div>
<svg class="tf-svg" id="nf-sem-svg" viewBox="0 0 640 220" role="img" aria-label="EPE of four iterative networks with the linear output layer and with SEM"></svg>
<figcaption id="nf-sem-cap"></figcaption>
</figure>

<p class="table-note">INT4: 4-bit weights and 8-bit activations, simulated with the same quantizer for both versions; in IRR-PWC, two layers stay in 8 bits.</p>

<script>
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("nf-sem-widget"); if (!root) return;
  var svg = document.getElementById("nf-sem-svg"), cap = document.getElementById("nf-sem-cap"), legend = document.getElementById("nf-sem-legend");
  var NETS = ["RAFT-small", "RAPIDFlow-it12", "RAPIDFlow-it1", "IRR-PWC"];
  /* EPE: Sintel Clean, Sintel Final, FlyingChairs (paper Table 1); FP32 is the linear version */
  var F32 = [[2.84, 4.06, 1.71], [2.57, 3.59, 1.71], [5.32, 6.07, 4.21], [2.94, 4.18, 1.83]];
  var LIN = [[17.83, 19.70, 8.96], [4.85, 5.83, 3.55], [9.73, 10.25, 8.69], [5.72, 6.72, 3.27]];
  var SEM = [[8.79, 10.46, 3.89], [3.27, 4.28, 2.33], [5.84, 6.57, 4.83], [4.43, 5.66, 2.70]];
  var st = { prec: "INT4", m: 0 };

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function clear() { while (svg.firstChild) svg.removeChild(svg.firstChild); }
  function vw() { return (svg.clientWidth || svg.parentNode.clientWidth || 640) < 520 ? 380 : 640; }
  function niceStep(span, n) {
    var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  }
  function tickLabel(v, step) { return Number.isInteger(step) ? v.toFixed(0) : v.toFixed(1); }
  function chipGroup(attr, onPick) {
    var bs = Array.prototype.slice.call(root.querySelectorAll("[" + attr + "]"));
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        bs.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        onPick(b.getAttribute(attr));
      });
    });
  }
  function axis(W, L, R, top, H, max, step) {
    var sx = function (v) { return L + (W - L - R) * v / max; };
    for (var tv = 0; tv <= max + 1e-9; tv += step) {
      el("line", { x1: sx(tv), x2: sx(tv), y1: top - 8, y2: H - 22, class: "tf-gridline" }, svg);
      el("text", { x: sx(tv), y: H - 6, "text-anchor": "middle", "font-size": 11, class: "tf-muted" }, svg, tickLabel(tv, step));
    }
    return sx;
  }

  function drawF32() {
    clear(); legend.style.display = "none";
    var W = vw(), L = W < 600 ? 112 : 140, R = W < 600 ? 48 : 60, top = 8, bh = 20, gap = 16;
    var H = top + NETS.length * (bh + gap) + 22;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var vals = F32.map(function (r) { return r[st.m]; });
    var vmax = Math.max.apply(null, vals) * 1.04, step = niceStep(vmax, 5), max = Math.ceil(vmax / step) * step;
    var sx = axis(W, L, R, top + 4, H, max, step);
    NETS.forEach(function (n, i) {
      var y = top + i * (bh + gap), v = F32[i][st.m];
      el("text", { x: L - 10, y: y + bh / 2 + 4.5, "text-anchor": "end", "font-size": 13 }, svg, n);
      var bar = el("rect", { x: L, y: y, height: bh, width: Math.max(1, sx(v) - L), rx: 4, fill: "var(--tf-ref)", class: "tf-anim" }, svg);
      el("title", {}, bar, n + " FP32: " + v.toFixed(2));
      el("text", { x: sx(v) + 6, y: y + bh / 2 + 4.5, "font-size": 12.5 }, svg, v.toFixed(2));
    });
    cap.innerHTML = "FP32 EPE of the linear version.";
  }

  function drawINT4() {
    clear(); legend.style.display = "";
    var W = vw(), L = W < 600 ? 112 : 140, R = W < 600 ? 96 : 120, top = 14, rowH = 36;
    var H = top + NETS.length * rowH + 18;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var hi = Math.max.apply(null, LIN.map(function (r) { return r[st.m]; }));
    var step = niceStep(hi, 5), max = Math.ceil(hi * 1.02 / step) * step;
    var sx = axis(W, L, R, top, H, max, step);
    var cuts = [];
    NETS.forEach(function (n, i) {
      var y = top + i * rowH + 6, f = F32[i][st.m], a = LIN[i][st.m], s = SEM[i][st.m];
      cuts.push(100 * (a - s) / a);
      el("text", { x: L - 10, y: y + 4.5, "text-anchor": "end", "font-size": 13 }, svg, n);
      /* arrow from the linear version to SEM: a light band, a line and a head touching the SEM dot */
      var hx = sx(s) + 8, room = (sx(a) - 8) - hx, hl = Math.min(8, room), hw = 0.6 * hl;
      el("line", { x1: sx(a), x2: sx(s), y1: y, y2: y, style: "stroke:var(--sem)", "stroke-opacity": 0.16, "stroke-width": 8, "stroke-linecap": "round" }, svg);
      if (room > hl + 2) el("line", { x1: sx(a) - 8, x2: hx + hl - 1, y1: y, y2: y, style: "stroke:var(--sem)", "stroke-width": 2 }, svg);
      if (hl >= 6) el("polygon", { points: hx + "," + y + " " + (hx + hl) + "," + (y - hw) + " " + (hx + hl) + "," + (y + hw), style: "fill:var(--sem)" }, svg);
      var tk = el("line", { x1: sx(f), x2: sx(f), y1: y - 9, y2: y + 9, stroke: "var(--tf-ref)", "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
      el("title", {}, tk, n + " FP32: " + f.toFixed(2));
      var c1 = el("circle", { cx: sx(a), cy: y, r: 6.5, fill: "var(--rb-lin-bottom)" }, svg); el("title", {}, c1, n + " INT4, linear: " + a.toFixed(2));
      var c2 = el("circle", { cx: sx(s), cy: y, r: 6.5, fill: "var(--sem)" }, svg); el("title", {}, c2, n + " INT4, SEM: " + s.toFixed(2));
      var t = el("text", { x: W - R + 14, y: y + 4.5, "font-size": 12.5 }, svg);
      el("tspan", { class: "tf-muted" }, t, a.toFixed(2) + " → ");
      el("tspan", { class: "tf-strong" }, t, s.toFixed(2));
    });
    var lo = Math.min.apply(null, cuts), up = Math.max.apply(null, cuts);
    cap.innerHTML = "With 4-bit weights, SEM lowers the error of the linear version by " + lo.toFixed(0) + "–" + up.toFixed(0) + "%.";
  }

  function draw() { if (st.prec === "F32") drawF32(); else drawINT4(); }
  chipGroup("data-sprec", function (v) { st.prec = v; draw(); });
  chipGroup("data-smetric", function (v) { st.m = +v; draw(); });
  draw();
  var last = window.innerWidth < 600, t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () { var now = window.innerWidth < 600; if (now !== last) { last = now; draw(); } }, 150);
  });
})();
</script>

### Comparison with Edge Optical Flow Networks

{# Table, hidden for now: the chart below shows the same numbers.
| Network | Params | GMACs | Sintel clean | Sintel final | Chairs | Hailo-8 FPS |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| NanoFlowNet | 0.17M | 0.93 | 14.14 | 14.31 | 10.39 | 120.55 |
| EdgeFlowNet | 2.75M | 19.98 | 8.65 | 9.22 | 5.50 | 76.30 |
| **NibbleFlow (ours)** | **0.51M** | 6.97 | **4.76** | **5.68** | **3.14** | 15.19 |

<p class="table-note">EPE of the INT4 networks on the Hailo-8, on Sintel and the FlyingChairs validation set. In FP32, NibbleFlow reaches 3.88 / 4.76 on Sintel clean / final. No network is trained or calibrated on Sintel.</p>
#}

{# Previous table note, hidden for now.
<p class="table-note">EPE of the INT4 networks quantized for the Hailo-8 (lower is better), on all 1041 Sintel pairs and 640 FlyingChairs validation pairs. In FP32, NibbleFlow reaches 3.88 / 4.76 on Sintel clean / final. No network is trained or calibrated on Sintel.</p>
#}

With 86% of its weights in 4 bits, NibbleFlow is the most accurate edge network on every benchmark.

{# Longer text, hidden for now.
With 86% of its weights in 4 bits, NibbleFlow cuts the Sintel error of EdgeFlowNet, the best deployable baseline, by **up to 45%** with **5.4× fewer parameters**. NanoFlowNet is smaller and faster, but its INT4 error is more than twice as high.
#}

<figure class="tf-widget" id="nf-bench-widget">
<div class="tf-controls">
<div class="tf-group"><span class="tf-group-label">Precision</span><button class="tf-chip" type="button" data-nprec="F32" aria-pressed="false">Float32</button><button class="tf-chip" type="button" data-nprec="INT4" aria-pressed="true">INT4</button><button class="tf-chip" type="button" data-nprec="GAP" aria-pressed="false">F32 → INT4</button></div>
<div class="tf-group"><span class="tf-group-label">Metric</span><button class="tf-chip" type="button" data-nmetric="0" aria-pressed="true">Sintel Clean</button><button class="tf-chip" type="button" data-nmetric="1" aria-pressed="false">Sintel Final</button><button class="tf-chip" type="button" data-nmetric="2" aria-pressed="false">FlyingChairs</button></div>
</div>
<svg class="tf-svg" id="nf-bench-svg" viewBox="0 0 640 200" role="img" aria-label="EPE of NibbleFlow, EdgeFlowNet and NanoFlowNet"></svg>
<figcaption id="nf-bench-cap"></figcaption>
</figure>

<p class="table-note">INT4 EPE and FPS on the Hailo-8, Float32 FPS on the CPU of a Raspberry Pi 5. No network is trained or calibrated on Sintel.</p>

<script>
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("nf-bench-widget"); if (!root) return;
  var svg = document.getElementById("nf-bench-svg"), cap = document.getElementById("nf-bench-cap");
  var KEYS = ["nibbleflow", "edgeflownet", "nanoflownet"];
  var COL = { nibbleflow: "var(--sem)", edgeflownet: "var(--tf-blue)", nanoflownet: "var(--tf-purple)" };
  var NAME = { nibbleflow: "NibbleFlow (Ours)", edgeflownet: "EdgeFlowNet", nanoflownet: "NanoFlowNet" };
  var PARAMS = { nibbleflow: "0.51M", edgeflownet: "2.75M", nanoflownet: "0.17M" };
  /* FPS (paper Table 1): Float32 on the CPU of a Raspberry Pi 5, INT4 on the Hailo-8 */
  var FPS = { F32: { nibbleflow: "2.25", edgeflownet: "1.02", nanoflownet: "11.24" },
              INT4: { nibbleflow: "15.19", edgeflownet: "76.30", nanoflownet: "120.55" } };
  /* EPE: Sintel Clean, Sintel Final, FlyingChairs (paper Table 1) */
  var T = {
    F32: { nibbleflow: [3.88, 4.76, 2.45], edgeflownet: [7.41, 8.25, 3.56], nanoflownet: [9.35, 9.83, 7.04] },
    INT4: { nibbleflow: [4.76, 5.68, 3.14], edgeflownet: [8.65, 9.22, 5.50], nanoflownet: [14.14, 14.31, 10.39] }
  };
  /* INT4 minus Float32, from the unrounded EPEs (paper supplementary) */
  var GAP = { nibbleflow: [0.87, 0.92, 0.69], edgeflownet: [1.24, 0.97, 1.94], nanoflownet: [4.78, 4.48, 3.35] };
  var st = { prec: "INT4", m: 0 };

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function clear() { while (svg.firstChild) svg.removeChild(svg.firstChild); }
  function vw() { return (svg.clientWidth || svg.parentNode.clientWidth || 640) < 520 ? 380 : 640; }
  function niceStep(span, n) {
    var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  }
  function tickLabel(v, step) { return Number.isInteger(step) ? v.toFixed(0) : v.toFixed(1); }
  function chipGroup(attr, onPick) {
    var bs = Array.prototype.slice.call(root.querySelectorAll("[" + attr + "]"));
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        bs.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        onPick(b.getAttribute(attr));
      });
    });
  }
  function label(x, y, k) {
    el("text", { x: x, y: y + 4.5, "text-anchor": "end", "font-size": 13, class: k === "nibbleflow" ? "tf-strong" : "" }, svg, NAME[k]);
    el("text", { x: x, y: y + 17.5, "text-anchor": "end", "font-size": 10.5, class: "tf-muted" }, svg, PARAMS[k] + (FPS[st.prec] ? ", " + FPS[st.prec][k] + " FPS" : ""));
  }

  function drawBars() {
    clear();
    var W = vw(), L = W < 600 ? 118 : 150, R = W < 600 ? 52 : 70, top = 8, bh = W < 600 ? 26 : 22, gap = W < 600 ? 24 : 18;
    var H = top + KEYS.length * (bh + gap) + 24;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var vals = KEYS.map(function (k) { return T[st.prec][k][st.m]; });
    var vmax = Math.max.apply(null, vals) * 1.04, step = niceStep(vmax, 5), max = Math.ceil(vmax / step) * step;
    var sx = function (v) { return L + (W - L - R) * v / max; };
    for (var tv = 0; tv <= max + 1e-9; tv += step) {
      el("line", { x1: sx(tv), x2: sx(tv), y1: top - 4, y2: H - 22, class: "tf-gridline" }, svg);
      el("text", { x: sx(tv), y: H - 6, "text-anchor": "middle", "font-size": 11, class: "tf-muted" }, svg, tickLabel(tv, step));
    }
    KEYS.forEach(function (k, i) {
      var y = top + i * (bh + gap), v = T[st.prec][k][st.m];
      label(L - 10, y + bh / 2, k);
      var bar = el("rect", { x: L, y: y, height: bh, width: Math.max(1, sx(v) - L), rx: 4, fill: COL[k], class: "tf-anim" }, svg);
      el("title", {}, bar, NAME[k] + ": " + v.toFixed(2));
      el("text", { x: sx(v) + 6, y: y + bh / 2 + 4.5, "font-size": 12.5, class: k === "nibbleflow" ? "tf-strong" : "" }, svg, v.toFixed(2));
    });
    var n = T[st.prec].nibbleflow[st.m], e = T[st.prec].edgeflownet[st.m];
    cap.innerHTML = "NibbleFlow is " + (100 * (e - n) / e).toFixed(0) + "% lower than EdgeFlowNet.";
  }

  function drawGap() {
    clear();
    var W = vw(), L = W < 600 ? 118 : 150, R = W < 600 ? 50 : 60, top = 14, rowH = 40;
    var H = top + KEYS.length * rowH + 22;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var vals = []; KEYS.forEach(function (k) { vals.push(T.F32[k][st.m], T.INT4[k][st.m]); });
    var hi = Math.max.apply(null, vals), step = niceStep(hi, 5), b = Math.ceil(hi * 1.05 / step) * step;
    var sx = function (v) { return L + (W - L - R) * v / b; };
    for (var tv = 0; tv <= b + 1e-9; tv += step) {
      el("line", { x1: sx(tv), x2: sx(tv), y1: top - 10, y2: H - 22, class: "tf-gridline" }, svg);
      el("text", { x: sx(tv), y: H - 6, "text-anchor": "middle", "font-size": 11, class: "tf-muted" }, svg, tickLabel(tv, step));
    }
    KEYS.forEach(function (k, i) {
      var y = top + i * rowH + 6, f = T.F32[k][st.m], q = T.INT4[k][st.m];
      label(L - 10, y, k);
      el("line", { x1: sx(f), x2: sx(q), y1: y, y2: y, stroke: COL[k], "stroke-width": 4, "stroke-linecap": "round" }, svg);
      var c1 = el("circle", { cx: sx(f), cy: y, r: 6, fill: COL[k] }, svg); el("title", {}, c1, NAME[k] + " Float32: " + f.toFixed(2));
      var c2 = el("circle", { cx: sx(q), cy: y, r: 6, fill: "var(--pp-surface)", stroke: COL[k], "stroke-width": 2.5 }, svg); el("title", {}, c2, NAME[k] + " INT4: " + q.toFixed(2));
      el("text", { x: sx(q) + 12, y: y + 4.5, "font-size": 12.5, class: k === "nibbleflow" ? "tf-strong" : "" }, svg, "+" + GAP[k][st.m].toFixed(2));
    });
    cap.innerHTML = "Float32 (filled) to INT4 (open).";
  }

  function draw() { if (st.prec === "GAP") drawGap(); else drawBars(); }
  chipGroup("data-nprec", function (v) { st.prec = v; draw(); });
  chipGroup("data-nmetric", function (v) { st.m = +v; draw(); });
  draw();
  var last = window.innerWidth < 600, t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () { var now = window.innerWidth < 600; if (now !== last) { last = now; draw(); } }, 150);
  });
})();
</script>

{# Previous text, hidden for now.
With 86% of its weights in 4 bits, NibbleFlow loses less than one pixel of EPE and reaches 4.76 and 5.68, which cuts the error of EdgeFlowNet, the best deployable baseline, by **up to 45%**, with **5.4× fewer parameters**. NanoFlowNet is smaller and faster, but its INT4 error is more than twice as high.
#}

{#
### A Controlled Test of the Update Alone

| Update | Clean | Final | Clean, last 50 | Final, last 50 | Range (oct.) | Max step |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Linear | 4.89 | 6.10 | 5.04 ± 0.07 | 6.23 ± 0.07 | 5.6 | 2<sup>−0.6</sup> px |
| **SEM** | **4.85** | **5.84** | **4.95 ± 0.06** | **5.99 ± 0.06** | **7.0** | **2<sup>0.1</sup> px** |

<p class="table-note">Sintel EPE of the same network, trained on FlyingChairs only with the same seed, changing only the output of the update block; last 50: mean ± std over the last 50 epochs. The range and the largest step are measured at the first update of the 1/32 level.</p>
#}

## Visual Odometry

INT4 flow into the same pose estimator, no depth. NibbleFlow has the lowest ATE on **7 of 11** sequences.

<div class="nf-paper">
{% figure src="static/videos/vo_trajectories_v2.mp4", poster="static/videos/vo_trajectories_v2.jpg", alt="Animation of the estimated visual odometry trajectories of NibbleFlow, EdgeFlowNet and NanoFlowNet being drawn against the ground truth on two UZH-FPV flights and two TartanAir trajectories, next to the input frames", caption="Trajectories drawn as each sequence progresses, against the ground truth (dashed)." %}
</div>

{# Static trajectory figure, hidden for now. Remove this comment wrapper to show it again.
{% figure src="static/images/vo_traj.png", alt="Estimated trajectories of NibbleFlow, EdgeFlowNet and NanoFlowNet against the ground truth on two UZH-FPV flights and two TartanAir trajectories", caption="**Visual odometry trajectories from optical flow alone with the INT4 models.** Estimated paths of NibbleFlow (orange), EdgeFlowNet (blue) and NanoFlowNet (purple) against the ground truth (black) for two UZH-FPV flights (a, b) and two TartanAir trajectories (c, d). NibbleFlow has the lowest ATE on all four and keeps the shape of the loops and of the turns, EdgeFlowNet keeps the shape but drifts further from the ground truth path, and the path of NanoFlowNet jitters and leaves it." %}
#}

{# Longer text, hidden for now. Remove this comment wrapper to show it again.
Dense flow on a small robot is rarely the end product, so we test whether the ranking survives a downstream task. The three deployable networks run in INT4 and feed the same pose estimator, the five point algorithm inside RANSAC. No depth is used and the translation scale is taken from the ground truth, so the metrics measure only how well the flow constrains the camera rotation and the direction of travel.
#}

{#
| Mean ATE (m) | NibbleFlow | EdgeFlowNet | NanoFlowNet | Ground truth flow |
|---|:---:|:---:|:---:|:---:|
| TartanAir, 8 synthetic trajectories | **4.95** | 6.70 | 10.64 | 0.26 |
| UZH-FPV, 3 real drone flights | **5.46** | 8.89 | 18.76 | n/a |

<p class="table-note">ATE after SE(3) alignment, mean over the sequences.</p>
#}

{# Longer table note, hidden for now.
<p class="table-note">Absolute trajectory error after SE(3) alignment, unweighted mean over the sequences. NibbleFlow has the lowest ATE on seven of the eleven sequences, EdgeFlowNet on four and NanoFlowNet on none.</p>
#}

{# Beyond Optical Flow, hidden for now.
## Beyond Optical Flow

We believe that the same principle applies to **any iterative regressor that must run in fixed point arithmetic**, such as depth or disparity refinement. We will release our code and trained checkpoints upon acceptance.
#}

<div class="pp-contact"><span class="pp-contact-label">Contact</span><a href="mailto:xiaoao.song@colorado.edu"><i class="fas fa-envelope" aria-hidden="true"></i><span>xiaoao.song@colorado.edu</span></a><a href="mailto:chahat.singh@colorado.edu"><i class="fas fa-envelope" aria-hidden="true"></i><span>chahat.singh@colorado.edu</span></a></div>
