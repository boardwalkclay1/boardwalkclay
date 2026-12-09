const station = {

    currentShow: null,

    schedule: [],

    playlists: [],

    async init() {

        await Promise.all([

            this.loadSchedule(),

            this.loadPlaylists()

        ]);

    },

    async loadSchedule() {

        const response =
            await fetch(
                "/api/schedule"
            );

        const data =
            await response.json();

        this.schedule = data;

    },

    async loadPlaylists() {

        const response =
            await fetch(
                "/api/playlists"
            );

        const data =
            await response.json();

        this.playlists = data;

    },

    async upcomingShows() {

        const response =
            await fetch(
                "/api/shows/upcoming"
            );

        return response.json();

    }

};

export default station;
