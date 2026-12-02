(function () {
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  if (!fullscreenBtn) return;

  function isFullscreenActive() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    );
  }

  function updateButtonLabel() {
    if (isFullscreenActive()) {
      fullscreenBtn.textContent = "Keluar Fullscreen";
      fullscreenBtn.setAttribute("aria-pressed", "true");
    } else {
      fullscreenBtn.textContent = "Fullscreen";
      fullscreenBtn.setAttribute("aria-pressed", "false");
    }
  }

  async function toggleFullscreen() {
    const target = document.documentElement;

    try {
      if (!isFullscreenActive()) {
        if (target.requestFullscreen) {
          await target.requestFullscreen();
        } else if (target.webkitRequestFullscreen) {
          target.webkitRequestFullscreen();
        } else if (target.msRequestFullscreen) {
          target.msRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      }
    } catch (err) {
      fullscreenBtn.textContent = "Fullscreen tak didukung";
    }
  }

  fullscreenBtn.addEventListener("click", toggleFullscreen);

  document.addEventListener("fullscreenchange", updateButtonLabel);
  document.addEventListener("webkitfullscreenchange", updateButtonLabel);
  document.addEventListener("mozfullscreenchange", updateButtonLabel);
  document.addEventListener("MSFullscreenChange", updateButtonLabel);

  updateButtonLabel();
})();