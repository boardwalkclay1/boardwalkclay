import loadPlayerVisual from "/radio/js/modules/structure/player-visuals.js";
import RadioMenu from "/radio/js/modules/structure/radio-menu.js";

import navigation from "./modules/navigation.js"; // optional

const radio = {

    version: "2.0.0",

    modules: {
        navigation,
        loadPlayerVisual,
        RadioMenu
    },

    async init() {

        // SPA navigation (only if you actually use it)
        if (navigation?.init) {
            await navigation.init();
        }

        // Load foreground visuals (the small images around the player)
        await loadPlayerVisual();

        // Initialize menu UI
        new RadioMenu();

        console.log("Boardwalk Visual System Ready");
    }
};

window.radio = radio;

document.addEventListener("DOMContentLoaded", () => radio.init());

export default radio;
