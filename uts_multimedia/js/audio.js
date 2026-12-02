(function () {
  // Ganti nama folder hero di sini sesuai folder di dalam assets/audio/
  // Contoh: "zilong", "alucard", "layla"
  const ACTIVE_HERO = "zilong";

  const heroLabelEl = document.getElementById("activeHeroLabel");
  const heroDefaultEl = document.getElementById("heroDefaultAudio");
  const heroSkinEl = document.getElementById("heroSkinAudio");
  const audioButtons = Array.from(document.querySelectorAll(".btn-audio"));

  function formatHeroName(folderName) {
    if (!folderName) return "";
    return folderName
      .split(/[-_\s]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(" ");
  }

  function setupHeroAudio(heroFolder) {
    const cleanFolder = (heroFolder || "").trim().toLowerCase();
    if (!cleanFolder) return;

    if (heroLabelEl) {
      heroLabelEl.textContent = formatHeroName(cleanFolder);
    }

    if (heroDefaultEl) {
      heroDefaultEl.src = `assets/audio/${cleanFolder}/default.mp3`;
      heroDefaultEl.load();
    }

    if (heroSkinEl) {
      heroSkinEl.src = `assets/audio/${cleanFolder}/skin.mp3`;
      heroSkinEl.load();
    }
  }

  function resetAllButtons(exceptBtn = null) {
    audioButtons.forEach((btn) => {
      if (btn === exceptBtn) return;
      btn.classList.remove("playing");
      if (btn.dataset.defaultLabel) {
        btn.textContent = btn.dataset.defaultLabel;
      }
    });
  }

  function stopAllAudio() {
    const allAudios = Array.from(document.querySelectorAll("audio"));
    allAudios.forEach((audioEl) => {
      audioEl.pause();
      audioEl.currentTime = 0;
    });
    resetAllButtons(null);
  }

  setupHeroAudio(ACTIVE_HERO);

  audioButtons.forEach((btn) => {
    const audioId = btn.dataset.audio;
    const audioEl = document.getElementById(audioId);
    if (!audioEl) return;

    btn.dataset.defaultLabel = btn.textContent.trim();

    btn.addEventListener("click", async () => {
      const isCurrentlyPlaying = !audioEl.paused;

      stopAllAudio();

      if (!isCurrentlyPlaying) {
        try {
          await audioEl.play();
          btn.classList.add("playing");
          btn.textContent = "Hentikan Audio";
        } catch (err) {
          btn.textContent = "File audio belum tersedia";
        }
      }
    });

    audioEl.addEventListener("ended", () => {
      btn.classList.remove("playing");
      btn.textContent = btn.dataset.defaultLabel;
    });
  });

  window.AudioController = {
    stopAll: stopAllAudio,
    setHero: setupHeroAudio,
  };
})();