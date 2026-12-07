// js/app.js

window.APP = {

    version: "1.0.0",

    user: null,

    settings: {
        radioPlaying: false,
        theme: "dark"
    },

    performance: null,

    notifications: [],

    initialized: false

};

const App = {

    async init() {

        console.log("Boardwalk Clay Starting...");

        try {

            await this.loadUser();

            await this.loadPerformance();

            this.bindButtons();

            this.bindNavigation();

            this.startClock();

            APP.initialized = true;

            console.log("Boardwalk Clay Ready");

        } catch (error) {

            console.error(error);

        }

    },

    async loadUser() {

        try {

            if (
                typeof account !== "undefined" &&
                account.load
            ) {

                APP.user = await account.load();

            }

        } catch (error) {

            console.error("User Load Failed", error);

        }

    },

    async loadPerformance() {

        try {

            if (
                typeof performances !== "undefined" &&
                performances.featured
            ) {

                APP.performance =
                    await performances.featured();

            }

        } catch (error) {

            console.error(
                "Performance Load Failed",
                error
            );

        }

    },

    bindButtons() {

        document
            .querySelectorAll("[data-link]")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    event => {

                        const url =
                            event.currentTarget.dataset.link;

                        if (!url) return;

                        location.href = url;

                    }
                );

            });

    },

    bindNavigation() {

        document
            .querySelectorAll("a[href^='#']")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    event => {

                        event.preventDefault();

                        const target =
                            document.querySelector(
                                link.getAttribute("href")
                            );

                        if (!target) return;

                        target.scrollIntoView({
                            behavior: "smooth"
                        });

                    }
                );

            });

    },

    startClock() {

        const clock =
            document.getElementById("live-clock");

        if (!clock) return;

        setInterval(() => {

            clock.textContent =
                new Date().toLocaleString();

        }, 1000);

    },

    notify(message, type = "info") {

        console.log(
            `[${type.toUpperCase()}]`,
            message
        );

        APP.notifications.push({
            message,
            type,
            timestamp: Date.now()
        });

    },

    logout() {

        localStorage.removeItem("session");

        location.href = "/index.html";

    }

};

window.Boardwalk = App;

document.addEventListener(
    "DOMContentLoaded",
    () => App.init()
);
