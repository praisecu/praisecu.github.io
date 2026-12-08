document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("[data-home-carousel]");

  if (!carousel) {
    return;
  }

  const slides = Array.from(
    carousel.querySelectorAll("[data-home-slide]")
  );

  const indicators = Array.from(
    carousel.querySelectorAll("[data-carousel-indicator]")
  );

  const previousButton = carousel.querySelector(
    "[data-carousel-previous]"
  );

  const nextButton = carousel.querySelector(
    "[data-carousel-next]"
  );

  if (slides.length < 2) {
    return;
  }

let currentIndex = 0;
let intervalId = null;

let swipePointerId = null;
let swipeStartX = 0;
let swipeStartY = 0;
let swipeMoved = false;
let suppressClick = false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function showSlide(index) {
    currentIndex = (
      index + slides.length
    ) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === currentIndex;

      slide.classList.toggle("is-active", isActive);
      slide.hidden = !isActive;
      slide.setAttribute(
        "aria-hidden",
        String(!isActive)
      );
    });

    // A video slide starts over when it is shown and rests while hidden.
    slides.forEach((slide, slideIndex) => {
      const video = slide.querySelector("video");

      if (!video) {
        return;
      }

      if (slideIndex === currentIndex && !prefersReducedMotion) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    indicators.forEach((indicator, indicatorIndex) => {
      const isActive = indicatorIndex === currentIndex;

      indicator.classList.toggle("is-active", isActive);
      indicator.setAttribute(
        "aria-current",
        String(isActive)
      );
    });
  }

  function showPreviousSlide() {
    showSlide(currentIndex - 1);
  }

  function showNextSlide() {
    showSlide(currentIndex + 1);
  }

  function stopAutomaticRotation() {
    if (intervalId !== null) {
      window.clearTimeout(intervalId);
      intervalId = null;
    }
  }

  function startAutomaticRotation() {
    stopAutomaticRotation();

    if (prefersReducedMotion || document.hidden) {
      return;
    }

    // A video slide stays for one full play of its video.
    const video = slides[currentIndex].querySelector("video");
    const delay =
      video && Number.isFinite(video.duration) && video.duration > 0
        ? Math.max(6500, video.duration * 1000)
        : 6500;

    intervalId = window.setTimeout(() => {
      showNextSlide();
      startAutomaticRotation();
    }, delay);
  }

  // Once a video's length is known, give its slide the full play; with
  // reduced motion the video rests on its poster.
  slides.forEach((slide, slideIndex) => {
    const video = slide.querySelector("video");

    if (!video) {
      return;
    }

    if (prefersReducedMotion) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }

    video.addEventListener("loadedmetadata", () => {
      if (slideIndex === currentIndex && intervalId !== null) {
        startAutomaticRotation();
      }
    });
  });

  previousButton?.addEventListener("click", () => {
    showPreviousSlide();
    startAutomaticRotation();
  });

  nextButton?.addEventListener("click", () => {
    showNextSlide();
    startAutomaticRotation();
  });

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      const slideIndex = Number(
        indicator.dataset.slideIndex
      );

      if (Number.isInteger(slideIndex)) {
        showSlide(slideIndex);
        startAutomaticRotation();
      }
    });
  });

  // Left/right arrow keys anywhere on the page move the slideshow while
  // it is on screen (not while typing in a field or using a modifier).
  document.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (carousel.contains(event.target)) return; // handled below
    const target = event.target;
    if (target && (target.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    const box = carousel.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= window.innerHeight) return;
    event.preventDefault();
    if (event.key === "ArrowLeft") showPreviousSlide();
    else showNextSlide();
    startAutomaticRotation();
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousSlide();
      startAutomaticRotation();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextSlide();
      startAutomaticRotation();
    }
  });

/* Touch and pen swipe navigation. */

carousel.addEventListener("pointerdown", (event) => {
  if (
    event.pointerType === "mouse" ||
    !event.isPrimary
  ) {
    return;
  }

  swipePointerId = event.pointerId;
  swipeStartX = event.clientX;
  swipeStartY = event.clientY;
  swipeMoved = false;

  stopAutomaticRotation();

  if (carousel.setPointerCapture) {
    carousel.setPointerCapture(event.pointerId);
  }
});

carousel.addEventListener("pointermove", (event) => {
  if (event.pointerId !== swipePointerId) {
    return;
  }

  const distanceX = event.clientX - swipeStartX;
  const distanceY = event.clientY - swipeStartY;

  if (
    Math.abs(distanceX) > 10 &&
    Math.abs(distanceX) > Math.abs(distanceY)
  ) {
    swipeMoved = true;
    event.preventDefault();
  }
});

carousel.addEventListener("pointerup", (event) => {
  if (event.pointerId !== swipePointerId) {
    return;
  }

  const distanceX = event.clientX - swipeStartX;
  const distanceY = event.clientY - swipeStartY;

  const swipeThreshold = Math.max(
    45,
    carousel.clientWidth * 0.1
  );

  const isHorizontalSwipe =
    swipeMoved &&
    Math.abs(distanceX) >= swipeThreshold &&
    Math.abs(distanceX) >
      Math.abs(distanceY) * 1.15;

  if (isHorizontalSwipe) {
    suppressClick = true;

    if (distanceX < 0) {
      showNextSlide();
    } else {
      showPreviousSlide();
    }

    window.setTimeout(() => {
      suppressClick = false;
    }, 400);
  }

  if (
    carousel.releasePointerCapture &&
    carousel.hasPointerCapture?.(event.pointerId)
  ) {
    carousel.releasePointerCapture(event.pointerId);
  }

  swipePointerId = null;
  swipeMoved = false;

  startAutomaticRotation();
});

carousel.addEventListener("pointercancel", (event) => {
  if (event.pointerId !== swipePointerId) {
    return;
  }

  swipePointerId = null;
  swipeMoved = false;

  startAutomaticRotation();
});

/*
 * Prevent the image link from opening when the gesture was
 * intended as a swipe.
 */

carousel.addEventListener(
  "click",
  (event) => {
    if (!suppressClick) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  },
  true
);

  carousel.addEventListener(
    "pointerenter",
    stopAutomaticRotation
  );

  carousel.addEventListener(
    "pointerleave",
    startAutomaticRotation
  );

  carousel.addEventListener(
    "focusin",
    stopAutomaticRotation
  );

  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      startAutomaticRotation();
    }
  });

  document.addEventListener(
    "visibilitychange",
    startAutomaticRotation
  );

  showSlide(0);
  startAutomaticRotation();
});