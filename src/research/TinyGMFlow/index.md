---
# Unlisted for now: no entry on the publications or news pages, kept out of search engines and the sitemap.
noindex: true
eleventyExcludeFromCollections: true

title: "TinyGMFlow: Learning Edge Optical Flow via Global Matching and Iterative Warping"
title_html: '<span class="title-gold">TinyGM</span>Flow: Learning Edge Optical Flow via Global Matching and Iterative Warping'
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
