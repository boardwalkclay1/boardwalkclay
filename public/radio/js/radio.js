import loadPlayerVisual from "/radio/js/modules/structure/player-visuals.js";
import RadioMenu from "/radio/js/modules/structure/radio-menu.js";

import songCenter from "./modules/songCenter.js";
import community from "./modules/community.js";
import platform from "./modules/platform.js";
import navigation from "./modules/navigation.js";

// If you have these modules, import them.
// If not, remove them from radio.modules and radio.init().
import radioCore from "./modules/radioCore.js";
import station from "./modules/station.js";

const radio = {

    version: "1.0.0",

    routes: {
        home: "/",
        radio: "/radio/",
        community: "/community/",
        chat: "/community/chat/",
        events: "/events/",
        schedule: "/radio/schedule/",
        playlists: "/radio/playlists/",
        sponsor: "/radio/sponsor/",
        requests: "/radio/request/",
        tickets: "/tickets/",
        videos: "/videos/",
        performances: "/performances/"
    },

    modules: {
        radioCore,
        station,
        songCenter,
        community,
        platform,
        navigation,
        loadPlayerVisual,
        RadioMenu
    },

    async init() {

        // Initialize navigation first
        await navigation.init();

        // Core radio systems
        await radioCore.init();
        await station.init();

        // Feature modules
        await songCenter.init();
        await community.init();
        await platform.init();

        // Visual player
        await loadPlayerVisual();

        // Menu UI
        new RadioMenu();

        console.log("Boardwalk Radio Waves Ready");
    }
};

window.radio = radio;

document.addEventListener("DOMContentLoaded", () => radio.init());

export default radio;
