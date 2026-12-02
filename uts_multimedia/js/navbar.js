(function () {
  const titleEl = document.getElementById("navSlideTitle");
  const counterEl = document.getElementById("slideCounter");
  const progressBarEl = document.getElementById("navProgressBar");
  const selectEl = document.getElementById("slideJump");

  function updateNavbar(currentIndex, totalSlides, slideTitle) {
    const slideNumber = currentIndex + 1;

    if (titleEl && slideTitle) {
      titleEl.textContent = slideTitle;
    }

    if (counterEl) {
      counterEl.textContent = `${slideNumber} / ${totalSlides}`;
    }

    if (progressBarEl && totalSlides > 0) {
      const percent = (slideNumber / totalSlides) * 100;
      progressBarEl.style.width = `${percent}%`;
    }

    if (selectEl && String(selectEl.value) !== String(slideNumber)) {
      selectEl.value = String(slideNumber);
    }
  }

  if (selectEl) {
    selectEl.addEventListener("change", (event) => {
      const targetSlide = Number(event.target.value);
      if (typeof window.goToSlide === "function") {
        window.goToSlide(targetSlide - 1);
      }
    });
  }

  window.NavbarController = {
    update: updateNavbar,
  };
})();