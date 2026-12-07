// js/community.js

const community = {

    async messages(limit = 100) {

        return API.get(
            `/api/community/messages?limit=${limit}`
        );

    },

    async online() {

        return API.get(
            "/api/community/online"
        );

    },

    async send(message) {

        return API.post(
            "/api/community/send",
            {
                message
            }
        );

    },

    async delete(id) {

        return API.post(
            "/api/community/delete",
            {
                id
            }
        );

    },

    async notifications() {

        return API.get(
            "/api/community/notifications"
        );

    },

    async markRead(id) {

        return API.post(
            "/api/community/read",
            {
                id
            }
        );

    }

};

window.community = community;
