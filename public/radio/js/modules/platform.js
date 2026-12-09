const platform = {

    settings: {},

    analytics: {},

    library: [],

    async init() {

        await this.loadSettings();

    },

    async loadSettings() {

        const saved =
            localStorage.getItem(
                "brw-settings"
            );

        this.settings =
            saved
            ? JSON.parse(saved)
            : {};

    },

    saveSettings() {

        localStorage.setItem(
            "brw-settings",
            JSON.stringify(
                this.settings
            )
        );

    },

    async getLibrary() {

        const response =
            await fetch(
                "/api/library"
            );

        return response.json();

    },

    async analyticsSummary() {

        const response =
            await fetch(
                "/api/analytics"
            );

        return response.json();

    }

};

export default platform;
