// js/radio.js

const radio = {

    player: null,

    streamUrl: "",

    init() {

        this.player =
            document.getElementById(
                "radio-player"
            );

    },

    play() {

        if (!this.player) return;

        this.player.play();

        APP.settings.radioPlaying = true;

    },

    pause() {

        if (!this.player) return;

        this.player.pause();

        APP.settings.radioPlaying = false;

    },

    toggle() {

        if (!this.player) return;

        if (this.player.paused) {

            this.play();

        } else {

            this.pause();

        }

    },

    async metadata() {

        return API.get(
            "/api/radio/current"
        );

    },

    async schedule() {

        return API.get(
            "/api/radio/schedule"
        );

    }

};

window.radio = radio;
