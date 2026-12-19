"use strict";

const GAME_URL = "./game.html";
const SAVE_KEY = "boardwalk-trail-save-v1";

const newGameBtn = document.getElementById("newGameBtn");
const continueBtn = document.getElementById("continueBtn");
const howBtn = document.getElementById("howBtn");
const howModal = document.getElementById("howModal");
const closeHowBtn = document.getElementById("closeHowBtn");

function hasSave() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return false;

    const data = JSON.parse(saved);
    return data !== null && typeof data === "object";
  } catch {
    return false;
  }
}

function updateContinue() {
  continueBtn.disabled = !hasSave();
}

newGameBtn.addEventListener("click", () => {
  if (hasSave()) {
    const confirmed = confirm(
      "Start a new game? Your previous saved progress will be replaced."
    );

    if (!confirmed) return;
  }

  sessionStorage.setItem("boardwalk-trail-start-mode", "new");
  window.location.href = GAME_URL;
});

continueBtn.addEventListener("click", () => {
  if (!hasSave()) return;

  sessionStorage.setItem("boardwalk-trail-start-mode", "continue");
  window.location.href = GAME_URL;
});

howBtn.addEventListener("click", () => {
  howModal.classList.add("open");
  closeHowBtn.focus();
});

function closeModal() {
  howModal.classList.remove("open");
  howBtn.focus();
}

closeHowBtn.addEventListener("click", closeModal);

howModal.addEventListener("click", event => {
  if (event.target === howModal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && howModal.classList.contains("open")) {
    closeModal();
  }
});

updateContinue();
