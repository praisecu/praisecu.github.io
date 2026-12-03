---
title: "UltimateFlow: Frame-Guided Event Optical Flow with Depth Foundation Priors"
title_html: '<span class="uf-accent">UltimateFlow</span>: Frame-Guided Event Optical Flow with Depth Foundation Priors'
description: "UltimateFlow gives a frozen RGB optical flow network to an event-based estimator as a dense input and a starting point, instead of blending the two at the output. It ranks first on the DSEC-Flow benchmark with an endpoint error of 0.525."
image: static/images/social.jpg
keywords: [event camera, optical flow, event-based vision, depth foundation models, sensor fusion, DSEC, MVSEC, UltimateFlow]

citation_date: "2026/11"

authors:
  - name: Chahat Deep Singh
    url: https://chahatdeep.github.io/
affiliations:
  - Perception, Robotics, AI and Sensing (PRAISe) Lab, University of Colorado Boulder
affiliations_html: '<a href="/"><b>P</b>erception, <b>R</b>obotics, <b>AI</b> and <b>S</b>ensing (<b>PRAISe</b>) Lab</a><br><a href="https://www.colorado.edu/" target="_blank" rel="noopener">University of Colorado Boulder</a>'

links:
  - text: arXiv
    url: https://arxiv.org/abs/2611.36861
    icon: ai ai-arxiv
  - text: Results
    url: "#results"
    icon: fas fa-chart-line
  - text: Video
    url: "#video"
    icon: fab fa-youtube
  - text: Code (Coming Soon)
    url: "#coming-soon"
    icon: fab fa-github
  - text: BibTeX
    url: "#BibTeX"
    icon: fas fa-quote-right
follow:                                  # second row: smaller chips under the buttons
  - text: Subscribe on YouTube
    url: https://www.youtube.com/@PRAISeCU?sub_confirmation=1
    icon: fab fa-youtube
  - text: Follow on LinkedIn
    url: https://www.linkedin.com/in/chahatdeep/
    icon: fab fa-linkedin-in
  - text: Follow on X
    url: https://x.com/intent/follow?screen_name=chahatdeep
    icon: fab fa-x-twitter

math: true
extra_css: [static/uflow.css]
extra_js: [static/uflow.js]

bibtex: |
  @misc{singh2026ultimateflow,
    title         = {UltimateFlow: Frame-Guided Event Optical Flow with Depth Foundation Priors},
    author        = {Singh, Chahat Deep},
    year          = {2026},
    eprint        = {2611.36861},
    archivePrefix = {arXiv},
    primaryClass  = {cs.CV},
    url           = {https://arxiv.org/abs/2611.36861}
  }
---

<div class="uf-hero" id="uf-hero">
<div class="uf-hero-inputs">
<div class="uf-tile"><canvas data-tile="frame" role="img" aria-label="RGB frames of a drive through a tunnel. The frame is dark inside the tunnel and saturated at its exit."></canvas><span class="uf-tag">RGB Frame</span></div>
<div class="uf-tile"><canvas data-tile="events" role="img" aria-label="Events of the same drive, positive in red and negative in blue"></canvas><span class="uf-tag">Events</span></div>
</div>
<div class="uf-tile uf-hero-out"><canvas data-tile="ours" data-cover="true" role="img" aria-label="Dense optical flow estimated by UltimateFlow for the same drive"></canvas><span class="uf-tag is-ours">UltimateFlow (E+I)</span></div>
</div>
<p class="uf-hero-caption"><strong>A tunnel in the DSEC test set.</strong> The frame goes dark, then saturates at the exit. The flow stays dense.</p>

<div class="uf-facts">
<div class="uf-fact">
<span class="uf-fact-kicker">Benchmark Rank</span>
<span class="uf-fact-num">1<small>out of 39</small></span>
<span class="uf-fact-viz" aria-hidden="true"><span class="uf-frank"></span></span>
<span class="uf-fact-text">DSEC-Flow benchmark, by endpoint error, as of Dec 2, 2026.</span>
</div>
<div class="uf-fact">
<span class="uf-fact-kicker">Endpoint Error</span>
<span class="uf-fact-num">0.525<small>px</small></span>
<span class="uf-fact-viz" aria-hidden="true">
<span class="uf-fbar" style="--w: 100%"><span>E&#8209;RAFT</span><span>0.788</span><i></i></span>
<span class="uf-fbar" style="--w: 91.2%"><span>IDNet</span><span>0.719</span><i></i></span>
<span class="uf-fbar" style="--w: 79.9%"><span>STFlow</span><span>0.630</span><i></i></span>
<span class="uf-fbar is-ours" style="--w: 66.6%"><span>UltimateFlow</span><span>0.525</span><i></i></span>
</span>
<span class="uf-fact-text">16% below the best published method.</span>
</div>
<div class="uf-fact">
<span class="uf-fact-kicker">Visual Odometry</span>
<span class="uf-fact-num">Less<small>drift</small></span>
<span class="uf-fact-viz" aria-hidden="true">
<span class="uf-fbar" style="--w: 100%"><span>Spike-FlowNet</span><span>31.2%</span><i></i></span>
<span class="uf-fbar" style="--w: 89.4%"><span>E-RAFT</span><span>27.9%</span><i></i></span>
<span class="uf-fbar is-ours" style="--w: 65.7%"><span>UltimateFlow</span><span>20.5%</span><i></i></span>
</span>
<span class="uf-fact-text">Translation drift on MVSEC outdoor_day1, 27% less than E&#8209;RAFT.</span>
</div>
<div class="uf-fact">
<span class="uf-fact-kicker">90% of Events Removed</span>
<span class="uf-fact-num">0.476<small>px</small></span>
<span class="uf-fact-viz" aria-hidden="true">
<span class="uf-fline">
<svg viewBox="0 0 100 40" preserveAspectRatio="none">
<path class="uf-fline-grid" d="M3 36H97M3 36V39M29.11 36V39M55.22 36V39M81.33 36V39M97 36V39"/>
<path class="uf-fline-base" d="M3 27.45L13.44 27.16L29.11 26.63L55.22 24.89L81.33 19.94L97 6.5"/>
<path class="uf-fline-ours" d="M3 33.61L13.44 33.61L29.11 33.73L55.22 33.21L81.33 32.74L97 31.58"/>
<path class="uf-fline-dot uf-fline-base" d="M97 6.5h0"/>
<path class="uf-fline-dot uf-fline-ours" d="M97 31.58h0"/>
</svg>
<span class="uf-fline-val is-base" style="--y: 16%">0.907</span>
<span class="uf-fline-val is-ours" style="--y: 79%">0.476</span>
</span>
<span class="uf-fline-axis"><span style="--x: 3%">0%</span><span class="is-minor" style="--x: 29.11%">25%</span><span style="--x: 55.22%">50%</span><span style="--x: 97%">90%</span></span>
<span class="uf-fline-key"><span><i></i>Events Only</span><span class="is-ours"><i></i>UltimateFlow</span></span>
</span>
<span class="uf-fact-text">Validation error as events are removed. Events alone climb from 0.547 to 0.907 px.</span>
</div>
</div>

## Abstract

Event cameras capture fast motion and extreme lighting where frame cameras fail, making event-based optical flow essential for agile robots and autonomous driving. Since events vanish in static and untextured regions, recent methods fuse them with RGB frames. However, current fusion methods are only marginally better than using events alone. In this paper, we introduce **UltimateFlow**, which rethinks how frames should be used for event-based optical flow. Rather than fusing frame features, we utilize a frozen RGB optical flow network, built on a depth foundation model, to provide an initial flow estimate and a per-pixel reliability map. A recurrent event-based estimator, built on an event depth foundation model, then refines this estimate without requiring additional labels. UltimateFlow achieves state-of-the-art results on the DSEC optical flow benchmark, ranking first of 39 entries with an endpoint error (EPE) of 0.525.

<p class="uf-note uf-update"><strong>Update, Dec 2, 2026:</strong> since the arXiv version (EPE 0.554 px), UltimateFlow has been fine-tuned to reach an EPE of 0.525 px.</p>

<div id="explore"></div>

## Qualitative Comparison

<p class="uf-lead">Drag the slider. The right side is always UltimateFlow (E+I).</p>

<div class="uf-explorer" id="uf-explorer"></div>

<p class="uf-note">Labels give the EPE on the whole test sequence, from the benchmark server. The public baseline checkpoints were trained on the validation sequence. UltimateFlow (E+I) is the 5-model ensemble.</p>

## Dense Guidance Versus Output Fusion

A frozen frame-based flow model, the <span class="uf-frame"><strong>guide</strong></span>, sees the texture that events miss. There are two ways to use it.

<div class="uf-duo">
<div class="uf-duo-card">
<span class="uf-kicker">Baseline</span>
<h4>Blend at the Output</h4>
<span class="uf-duo-eq">$$f^{\star}=G\,\big[w\,f^{\mathrm{T}}+(1-w)\,\hat f\,\big]+(1-G)\,\hat f$$</span>
<p>One weight $$w$$ serves every pixel inside the gate $$G$$. The estimator never sees the guide.</p>
<div class="uf-duo-score"><b>0.670</b> test EPE with every component tuned</div>
</div>
<div class="uf-duo-card is-ours">
<span class="uf-kicker">UltimateFlow</span>
<h4>Guide at the Input</h4>
<span class="uf-duo-eq">$$f^{0}=G\,f^{\mathrm{T}}+(1-G)\,f^{\text{init}},\quad \mathbf{g}=\big[f^{\mathrm{T}},\,G,\,r\big]$$</span>
<p>Guide flow, gate and residual $$r$$ are inputs, and the refinement starts from the guide. The estimator decides per pixel.</p>
<div class="uf-duo-score"><b>0.636</b> test EPE in a single pass</div>
</div>
</div>

<div class="key-idea"><strong>Key insight.</strong> Give the frozen model to the estimator as an input and a starting point, not as a second opinion blended at its output.</div>

## Method

<figure class="media-figure">
<div class="uf-scroll uf-arch-scroll">
<div class="uf-arch" data-detail="UltimateFlow/static/images/arch/architecture.svg" tabindex="0" title="Open the detailed architecture" role="img" aria-label="Architecture. Frame branch: two RGB frames go into a frozen, off-the-shelf RGB optical flow model (FlowSeek-T), which gives a guide flow, a gate of trusted pixels and a round-trip residual. Event branch: events go into encoders with a frozen event depth model (Depth AnyEvent), then into trained recurrent refinement, which outputs the optical flow. The guide outputs enter the refinement as inputs and as its starting flow.">
<div class="uf-arch-tile" style="grid-area: 1 / 1"><img src="UltimateFlow/static/images/arch/frames.webp" alt="" loading="lazy"><span class="uf-arch-time" aria-hidden="true"><svg viewBox="0 0 200 8" preserveAspectRatio="none"><path class="is-line" d="M4 4H196"/><path class="is-tick" d="M4 4h0M100 4h0M196 4h0"/></svg><b>t<sub>0</sub></b><b>+50 ms</b><b>t<sub>1</sub></b></span><span>RGB Frames</span></div>
<div class="uf-arch-arrow" style="grid-area: 1 / 2"></div>
<div class="uf-arch-box is-frame" style="grid-area: 1 / 3"><span class="uf-arch-kicker"><i class="fas fa-snowflake" aria-hidden="true"></i> Frozen Depth and Flow Prior</span><b>Frame Guide</b><small>An RGB optical flow model (FlowSeek-T), checked forward and backward</small></div>
<div class="uf-arch-arrow" style="grid-area: 1 / 4"></div>
<div class="uf-arch-guide" style="grid-area: 1 / 5">
<div class="uf-arch-tile is-small"><img src="UltimateFlow/static/images/arch/guide.webp" alt="" loading="lazy"><span>Guide Flow</span><em>its motion estimate</em></div>
<div class="uf-arch-tile is-small"><img src="UltimateFlow/static/images/arch/gate.webp" alt="" loading="lazy"><span>Gate</span><em>pixels it trusts</em></div>
<div class="uf-arch-tile is-small"><img src="UltimateFlow/static/images/arch/residual.webp" alt="" loading="lazy"><span>Residual</span><em>round-trip error</em></div>
</div>
<div class="uf-arch-down" style="grid-area: 2 / 5"><span>Inputs and starting flow</span></div>
<div class="uf-arch-tile" style="grid-area: 3 / 1"><img src="UltimateFlow/static/images/arch/events.webp" alt="" loading="lazy"><span class="uf-arch-evline" aria-hidden="true"><svg viewBox="0 0 200 14" preserveAspectRatio="none"><path class="is-neg" d="M2.3 0v6h1.0v-6zM4.6 0v6h0.6v-6zM6.5 0v6h1.0v-6zM8.0 0v6h0.45v-6zM8.9 0v6h0.45v-6zM11.4 0v6h0.45v-6zM12.7 0v6h1.0v-6zM15.0 0v6h0.6v-6zM16.9 0v6h0.45v-6zM17.9 0v6h0.6v-6zM19.4 0v6h0.8v-6zM20.7 0v6h1.3v-6zM22.7 0v6h1.0v-6zM24.0 0v6h1.0v-6zM27.6 0v6h0.8v-6zM28.9 0v6h1.3v-6zM30.5 0v6h1.3v-6zM32.7 0v6h0.45v-6zM36.5 0v6h0.45v-6zM37.3 0v6h1.0v-6zM40.3 0v6h1.0v-6zM42.6 0v6h0.6v-6zM43.9 0v6h0.8v-6zM46.2 0v6h0.6v-6zM47.2 0v6h0.45v-6zM48.5 0v6h0.6v-6zM49.6 0v6h1.0v-6zM52.6 0v6h0.6v-6zM54.1 0v6h0.45v-6zM55.1 0v6h0.45v-6zM58.0 0v6h0.6v-6zM59.9 0v6h1.3v-6zM61.7 0v6h0.6v-6zM62.6 0v6h1.3v-6zM64.6 0v6h1.0v-6zM66.0 0v6h0.6v-6zM67.1 0v6h0.45v-6zM68.2 0v6h1.3v-6zM70.8 0v6h1.0v-6zM72.3 0v6h1.0v-6zM75.9 0v6h0.6v-6zM77.0 0v6h1.3v-6zM79.2 0v6h1.0v-6zM81.1 0v6h0.45v-6zM83.7 0v6h1.0v-6zM86.0 0v6h1.0v-6zM87.5 0v6h0.45v-6zM88.9 0v6h1.3v-6zM91.5 0v6h1.3v-6zM93.3 0v6h0.6v-6zM94.2 0v6h0.8v-6zM95.5 0v6h0.45v-6zM96.7 0v6h0.8v-6zM98.0 0v6h0.45v-6zM99.3 0v6h0.8v-6zM102.1 0v6h1.3v-6zM103.9 0v6h1.3v-6zM109.7 0v6h1.3v-6zM111.9 0v6h0.45v-6zM114.0 0v6h1.0v-6zM119.5 0v6h0.6v-6zM120.8 0v6h0.8v-6zM125.6 0v6h0.45v-6zM126.9 0v6h1.0v-6zM129.2 0v6h0.45v-6zM133.0 0v6h0.8v-6zM135.8 0v6h1.3v-6zM138.0 0v6h1.3v-6zM140.6 0v6h0.45v-6zM141.4 0v6h1.0v-6zM144.4 0v6h0.45v-6zM146.2 0v6h1.0v-6zM147.5 0v6h0.8v-6zM150.3 0v6h1.3v-6zM152.1 0v6h0.8v-6zM155.5 0v6h1.0v-6zM157.0 0v6h1.0v-6zM158.5 0v6h0.6v-6zM160.4 0v6h0.8v-6zM161.7 0v6h1.0v-6zM164.2 0v6h0.6v-6zM167.4 0v6h1.0v-6zM169.3 0v6h0.8v-6zM171.4 0v6h1.0v-6zM173.9 0v6h0.8v-6zM175.4 0v6h1.3v-6zM177.2 0v6h1.0v-6zM178.6 0v6h0.8v-6zM180.7 0v6h1.0v-6zM185.8 0v6h0.6v-6zM187.3 0v6h0.8v-6zM188.5 0v6h1.0v-6zM189.8 0v6h0.6v-6zM191.1 0v6h1.3v-6zM193.7 0v6h1.3v-6zM195.5 0v6h1.0v-6zM198.5 0v6h0.6v-6z"/><path class="is-pos" d="M0.4 8v6h1.0v-6zM2.3 8v6h0.6v-6zM3.2 8v6h1.0v-6zM6.2 8v6h1.3v-6zM8.2 8v6h1.0v-6zM9.8 8v6h0.45v-6zM12.2 8v6h0.45v-6zM15.3 8v6h0.8v-6zM18.1 8v6h0.45v-6zM18.9 8v6h0.45v-6zM20.6 8v6h1.0v-6zM22.5 8v6h0.45v-6zM23.3 8v6h1.0v-6zM24.8 8v6h1.3v-6zM26.6 8v6h1.0v-6zM28.9 8v6h1.3v-6zM35.8 8v6h0.6v-6zM37.7 8v6h0.8v-6zM39.8 8v6h0.6v-6zM41.7 8v6h0.8v-6zM43.4 8v6h1.3v-6zM45.2 8v6h1.3v-6zM47.8 8v6h1.0v-6zM50.1 8v6h0.45v-6zM51.8 8v6h1.0v-6zM55.8 8v6h1.3v-6zM57.4 8v6h0.6v-6zM59.3 8v6h1.0v-6zM61.2 8v6h0.8v-6zM62.9 8v6h0.6v-6zM64.4 8v6h1.3v-6zM66.2 8v6h1.0v-6zM67.9 8v6h0.6v-6zM68.9 8v6h0.45v-6zM69.8 8v6h0.45v-6zM71.0 8v6h0.8v-6zM72.7 8v6h0.45v-6zM74.5 8v6h0.45v-6zM76.2 8v6h0.8v-6zM80.7 8v6h1.0v-6zM83.0 8v6h1.3v-6zM84.8 8v6h1.3v-6zM87.3 8v6h0.6v-6zM89.2 8v6h1.3v-6zM92.5 8v6h1.3v-6zM94.3 8v6h0.6v-6zM95.4 8v6h0.45v-6zM96.4 8v6h0.6v-6zM97.7 8v6h1.0v-6zM99.6 8v6h1.3v-6zM101.4 8v6h0.6v-6zM104.0 8v6h0.45v-6zM107.2 8v6h0.45v-6zM109.7 8v6h0.8v-6zM112.5 8v6h0.6v-6zM114.0 8v6h0.45v-6zM115.7 8v6h1.3v-6zM118.3 8v6h1.0v-6zM119.8 8v6h0.45v-6zM121.9 8v6h1.3v-6zM125.2 8v6h1.0v-6zM126.6 8v6h0.8v-6zM128.3 8v6h1.3v-6zM130.1 8v6h1.3v-6zM133.4 8v6h0.45v-6zM134.3 8v6h1.0v-6zM137.3 8v6h0.8v-6zM138.7 8v6h1.3v-6zM141.2 8v6h0.45v-6zM142.1 8v6h1.0v-6zM143.6 8v6h1.3v-6zM145.6 8v6h0.8v-6zM146.7 8v6h0.6v-6zM150.1 8v6h0.8v-6zM151.4 8v6h1.0v-6zM152.9 8v6h0.45v-6zM154.1 8v6h1.0v-6zM155.8 8v6h1.3v-6zM157.8 8v6h0.8v-6zM160.6 8v6h1.0v-6zM162.9 8v6h0.45v-6zM164.2 8v6h0.6v-6zM165.7 8v6h1.3v-6zM168.3 8v6h0.45v-6zM169.5 8v6h1.0v-6zM170.8 8v6h0.6v-6zM171.8 8v6h0.45v-6zM172.9 8v6h0.8v-6zM177.3 8v6h0.45v-6zM179.8 8v6h0.45v-6zM182.2 8v6h0.45v-6zM183.2 8v6h1.0v-6zM184.7 8v6h1.0v-6zM187.0 8v6h0.45v-6zM188.3 8v6h1.0v-6zM190.2 8v6h1.3v-6zM192.8 8v6h0.8v-6zM197.6 8v6h0.8v-6zM198.9 8v6h1.3v-6z"/></svg></span><span>Events</span></div>
<div class="uf-arch-arrow" style="grid-area: 3 / 2"></div>
<div class="uf-arch-box is-event" style="grid-area: 3 / 3"><span class="uf-arch-kicker"><i class="fas fa-snowflake" aria-hidden="true"></i> Frozen Depth Prior</span><b>Event Features</b><small>Encoders with an event depth model (Depth AnyEvent)</small></div>
<div class="uf-arch-arrow" style="grid-area: 3 / 4"></div>
<div class="uf-arch-box is-ours" style="grid-area: 3 / 5"><span class="uf-arch-kicker"><i class="fas fa-graduation-cap" aria-hidden="true"></i> Trained</span><b>Recurrent Refinement</b><small>Refines the flow step by step, deciding per pixel how much to trust the guide</small></div>
<div class="uf-arch-arrow" style="grid-area: 3 / 6"></div>
<div class="uf-arch-tile is-out" style="grid-area: 3 / 7"><img src="UltimateFlow/static/images/arch/ours.webp" alt="" loading="lazy"><span>UltimateFlow (E+I)</span></div>
</div>
</div>
<img class="uf-arch-paper" src="UltimateFlow/static/images/arch/architecture.svg" alt="Detailed architecture of UltimateFlow from the paper: a frozen frame branch gives the guide flow, gate and residual, which enter the trained event branch as inputs and as its starting flow" title="Open the detailed architecture" loading="lazy">
<figcaption><strong>Architecture.</strong> The frozen guide's flow, gate and residual enter the event-based estimator as inputs and as its starting point. <button type="button" class="uf-arch-open">Click for the detailed architecture.</button></figcaption>
</figure>

<div id="results"></div>

## DSEC-Flow Benchmark

1 out of 39 entries by EPE on the DSEC-Flow test server, as of Dec 2, 2026.

<figure class="media-figure">
<div class="uf-chart" id="uf-leaderboard"></div>
<figcaption><strong>DSEC-Flow test server.</strong> EPE against 3PE of the published event-based methods. Circles use events, triangles use events and frames. †Pretrained on synthetic event data.</figcaption>
</figure>

### Test-Set Ablation

Each step is one evaluation on the test server. Output-level fusion stops at 0.670. Dense guidance alone reaches 0.636.

<figure class="media-figure">
<div class="uf-chart" id="uf-stack"></div>
<figcaption><strong>Ablation on the DSEC test set.</strong> Select a step to see what it adds.</figcaption>
</figure>

<div id="robust"></div>

## Robustness to Sensor Degradation

Pick a degradation. The tiles show one validation frame, and the bars the whole validation set.

<div class="uf-robust" id="uf-robust"></div>

<p class="uf-note">BFlow (E+I) was trained on this sequence. With 95% of the events removed it is ahead on this frame, but not on average. Dark frames are brightened for display.</p>

## Generalization Beyond DSEC

### MVSEC Benchmark

Fine-tuned on MVSEC, UltimateFlow has a lower EPE than EV-FlowNet, E-RAFT, TMA and EDCFlow on all three indoor sequences, and trails EDCFlow by 0.04 px outdoors.

### Visual Odometry

{% figure src="static/videos/vo_trajectories.mp4", poster="static/videos/vo_trajectories.jpg", alt="Animation of the visual odometry trajectories of UltimateFlow, E-RAFT and Spike-FlowNet drawn against the ground truth on three 40 s windows of MVSEC outdoor_day1, with the camera frame of each moment", caption="**Trajectories from flow** on MVSEC outdoor_day1, drawn as the drive progresses, against the ground truth (dashed). ATE per method." %}

Poses chained from an essential matrix fitted to each flow. UltimateFlow has the lowest translation drift (20.5%, against 27.9% for E-RAFT and 31.2% for Spike-FlowNet). Indoors it trails Spike-FlowNet on the translation direction.

<div id="video"></div>

## UltimateFlow Video

{% youtube id="D6K74Of1T08", poster="static/images/video_poster.jpg", title="UltimateFlow video" %}

## Acknowledgments

<div class="uf-sponsor">
<img src="/img/logo/gcp.png" alt="Google Cloud" width="56" height="56" loading="lazy">
<p>This work was supported by a <strong>Google Cloud Research Credits</strong> award from Google.</p>
</div>

<div class="pp-contact"><span class="pp-contact-label">Contact</span><a href="mailto:chahat.singh@colorado.edu"><i class="fas fa-envelope" aria-hidden="true"></i><span>chahat.singh@colorado.edu</span></a></div>
