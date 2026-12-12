import visuals from "/radio/js/modules/structure/player-visuals.js";
import menu from "/radio/js/modules/structure/radio-menu.js";
import songCenter from "./modules/songCenter.js";
import community from "./modules/community.js";
import platform from "./modules/platform.js";
import navigation from "./modules/navigation.js";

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
        navigation
    },

    async init() {

        await navigation.init();

        await radioCore.init();

        await station.init();

        await songCenter.init();

        await community.init();

        await platform.init();

        console.log(
            "Boardwalk Radio Waves Ready"
        );

    }

};

window.radio = radio;

document.addEventListener(
    "DOMContentLoaded",
    () => radio.init()
);

export default radio;
