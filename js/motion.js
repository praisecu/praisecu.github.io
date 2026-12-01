/*
 * Site-wide scroll reveal. Pairs with css/motion.css.
 * Elements matching SELECTOR fade and rise in as they enter the
 * viewport; siblings revealed together are lightly staggered.
 */
(function () {
  var root = document.documentElement;
  var SELECTOR = [
    ".modern-page-heading", ".team-hiring", ".team-section-heading",
    ".team-card", ".team-alumni__item", ".research-card",
    ".media-section-heading", ".media-item", ".publication-item",
    ".news-entry", ".home-section-heading", ".home-about__kicker", ".home-about__title",
    ".home-about__copy", ".home-about__actions", ".teaching-course", ".tc-card", ".tc-card",
    ".teaching-archive", ".modern-page-card", ".course-quick__surface", ".cq",
    ".course-content-section", ".course-content-preamble", ".publication-hero .columns",
    ".teaser .container", ".page-content > *", ".bibtex-section .container"
  ].join(",");

  function showAll() {
    document.querySelectorAll(SELECTOR).forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (!root.classList.contains("motion") || !("IntersectionObserver" in window)) {
    root.classList.remove("motion");
    return;
  }

  function reveal(el, delay) {
    el.style.setProperty("--reveal-delay", delay + "ms");
    el.classList.add("reveal-anim");
    // Next frame so the transition runs from the hidden state.
    requestAnimationFrame(function () {
      el.classList.add("is-visible");
    });
    setTimeout(function () {
      el.classList.remove("reveal-anim");
      el.style.removeProperty("--reveal-delay");
    }, 320 + delay);
  }

  var observer = new IntersectionObserver(function (entries) {
    // Anything skipped by a fast jump past it shows at once.
    entries.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.bottom < 0) {
        observer.unobserve(e.target);
        e.target.classList.add("is-visible");
      }
    });
    var batch = entries.filter(function (e) { return e.isIntersecting; });
    batch.forEach(function (entry, i) {
      observer.unobserve(entry.target);
      reveal(entry.target, Math.min(i * 20, 120));
    });
  }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });

  function init() {
    document.querySelectorAll(SELECTOR).forEach(function (el) {
      observer.observe(el);
    });
    root.classList.add("motion-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Printing should never hide content.
  window.addEventListener("beforeprint", showAll);
})();
