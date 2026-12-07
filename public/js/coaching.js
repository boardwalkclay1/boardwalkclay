// js/coaching.js

const coaching = {

    async packages() {

        return API.get(
            "/api/coaching/packages"
        );

    },

    async sessions() {

        return API.get(
            "/api/coaching/sessions"
        );

    },

    async book(data) {

        return API.post(
            "/api/coaching/book",
            data
        );

    },

    async cancel(id) {

        return API.post(
            "/api/coaching/cancel",
            {
                id
            }
        );

    },

    async notes(id) {

        return API.get(
            `/api/coaching/notes/${id}`
        );

    },

    async reviewVideo(data) {

        return API.post(
            "/api/coaching/review",
            data
        );

    }

};

window.coaching = coaching;
