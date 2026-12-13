import loadPlayerVisual from "/radio/js/modules/structure/player-visuals.js";
import RadioMenu from "/radio/js/modules/structure/radio-menu.js";
import navigation from "./modules/navigation.js";

const radio = {

    version: "3.1.0",

    modules: {
        navigation,
        loadPlayerVisual,
        RadioMenu
    },

    audio: null,
    playBtn: null,
    volumeBtn: null,

    async init() {

        // SPA navigation
        if (navigation?.init) {
            await navigation.init();
        }

        // Visual player
        await loadPlayerVisual();

        // Menu system
        new RadioMenu();

        // Setup audio stream
        this.setupAudio();

        // Connect UI buttons
        this.connectButtons();

        console.log("Boardwalk Skate Radio Ready");
    },

    setupAudio() {
        this.audio = new Audio("https://streaming.live365.com/a50095");
        this.audio.preload = "none";
        this.audio.crossOrigin = "anonymous";
    },

    connectButtons() {

        this.playBtn = document.getElementById("playPauseBtn");
        this.volumeBtn = document.getElementById("volumeBtn");

        // PLAY / PAUSE
        this.playBtn.addEventListener("click", () => {

            if (this.audio.paused) {
                this.audio.play();
                this.playBtn.classList.remove("paused");
                this.playBtn.classList.add("playing");
            } else {
                this.audio.pause();
                this.playBtn.classList.remove("playing");
                this.playBtn.classList.add("paused");
            }
        });

        // VOLUME (mute toggle)
        this.volumeBtn.addEventListener("click", () => {

            this.audio.muted = !this.audio.muted;

            if (this.audio.muted) {
                this.volumeBtn.classList.add("muted");
            } else {
                this.volumeBtn.classList.remove("muted");
            }
        });
    }
};

window.radio = radio;

document.addEventListener("DOMContentLoaded", () => radio.init());

export default radio;
