import loadPlayerVisual from "/radio/js/modules/structure/player-visuals.js";
import RadioMenu from "/radio/js/modules/structure/radio-menu.js";

import navigation from "./modules/navigation.js"; // remove if not needed

const radio = {

    version: "2.0.0",

    modules: {
        navigation,      // remove if not needed
        loadPlayerVisual,
        RadioMenu
    },

    async init() {

        // If you still want SPA navigation, keep this:
        if (navigation?.init) {
            await navigation.init();
        }

        // Foreground visual flipper
        await loadPlayerVisual();

        // Menu UI (drawer + puff menu)
        new RadioMenu();

        console.log("Boardwalk Visual System Ready");
    }
};

window.radio = radio;

document.addEventListener("DOMContentLoaded", () => radio.init());

export default radio;
