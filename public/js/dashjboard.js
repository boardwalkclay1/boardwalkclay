// js/dashboard.js

const dashboard = {

    async load() {

        const [
            tickets,
            sessions,
            notifications
        ] = await Promise.all([
            commerce.tickets(),
            coaching.sessions(),
            community.notifications()
        ]);

        return {
            tickets,
            sessions,
            notifications
        };

    },

    async render() {

        const data =
            await this.load();

        console.log(
            "Dashboard Data",
            data
        );

    }

};

window.dashboard = dashboard;
