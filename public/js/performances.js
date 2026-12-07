// js/performances.js

const performances = {

    async featured() {

        return API.get(
            "/api/performances/featured"
        );

    },

    async upcoming() {

        return API.get(
            "/api/performances/upcoming"
        );

    },

    async list() {

        return API.get(
            "/api/performances/list"
        );

    },

    async details(id) {

        return API.get(
            `/api/performances/${id}`
        );

    },

    async comments(id) {

        return API.get(
            `/api/performances/${id}/comments`
        );

    },

    async comment(
        performanceId,
        message
    ) {

        return API.post(
            "/api/performances/comment",
            {
                performanceId,
                message
            }
        );

    },

    async like(id) {

        return API.post(
            "/api/performances/like",
            {
                id
            }
        );

    },

    async replay(id) {

        return API.get(
            `/api/performances/replay/${id}`
        );

    },

    async access(id) {

        return API.get(
            `/api/performances/access/${id}`
        );

    }

};

window.performances = performances;
