const radioCore = {

    player: null,

    currentTrack: {},

    async init() {

        this.player =
            document.getElementById(
                "radio-player"
            );

        await this.loadMetadata();

    },

    play() {

        if (!this.player) return;

        this.player.play();

    },

    pause() {

        if (!this.player) return;

        this.player.pause();

    },

    toggle() {

        if (!this.player) return;

        if (this.player.paused) {

            this.play();

        } else {

            this.pause();

        }

    },

    async loadMetadata() {

        try {

            const response =
                await fetch(
                    "/api/radio/current"
                );

            this.currentTrack =
                await response.json();

        } catch (error) {

            console.error(error);

        }

    }

};

export default radioCore;
