const songCenter = {

    requests: [],

    sponsored: [],

    async init() {

        return true;

    },

    async submitRequest(data) {

        const response =
            await fetch(
                "/api/requests",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(data)
                }
            );

        return response.json();

    },

    async sponsorSong(data) {

        const response =
            await fetch(
                "/api/sponsor-songs",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(data)
                }
            );

        return response.json();

    },

    async todaysSponsors() {

        const response =
            await fetch(
                "/api/sponsor-songs/today"
            );

        return response.json();

    }

};

export default songCenter;
