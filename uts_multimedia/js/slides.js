(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  const quizButtons = Array.from(document.querySelectorAll(".quiz-btn"));
  const quizFeedback = document.getElementById("quizFeedback");

  let currentIndex = 0;

  function renderSlide(index) {
    if (!slides.length) return;

    const clampedIndex = Math.max(0, Math.min(index, slides.length - 1));
    currentIndex = clampedIndex;

    if (window.AudioController && typeof window.AudioController.stopAll === "function") {
      window.AudioController.stopAll();
    }

    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === currentIndex);
    });

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;

    const activeSlide = slides[currentIndex];
    const activeTitle = activeSlide ? activeSlide.dataset.title : "";

    if (window.NavbarController && typeof window.NavbarController.update === "function") {
      window.NavbarController.update(currentIndex, slides.length, activeTitle);
    }
  }

  function goToSlide(index) {
    renderSlide(index);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));
  }

  document.addEventListener("keydown", (event) => {
    const tagName = document.activeElement ? document.activeElement.tagName : "";
    if (tagName === "SELECT" || tagName === "INPUT" || tagName === "TEXTAREA") return;

    if (event.key === "ArrowRight") {
      renderSlide(currentIndex + 1);
    } else if (event.key === "ArrowLeft") {
      renderSlide(currentIndex - 1);
    }
  });

  // Logika Kuis Interaktif (Slide 18)
  quizButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isCorrect = btn.dataset.answer === "correct";

      quizButtons.forEach((item) => {
        item.classList.remove("correct", "wrong");
      });

      btn.classList.add(isCorrect ? "correct" : "wrong");

      if (quizFeedback) {
        if (isCorrect) {
          quizFeedback.textContent =
            "Tepat! Lossy compression (seperti OGG Vorbis atau MP3) memangkas bagian suara yang kurang terdengar agar ukuran file jauh lebih kecil.";
          quizFeedback.style.color = "#22c55e";
        } else {
          quizFeedback.textContent =
            "Belum tepat. Coba ingat kembali jenis kompresi yang memangkas data tidak penting demi efisiensi ukuran file.";
          quizFeedback.style.color = "#ef4444";
        }
      }
    });
  });

  window.goToSlide = goToSlide;
  renderSlide(0);
})();