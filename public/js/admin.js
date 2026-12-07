// js/admin.js

const admin = {

    async dashboard() {

        return API.get(
            "/api/admin/dashboard"
        );

    },

    async createPerformance(data) {

        return API.post(
            "/api/admin/performance/create",
            data
        );

    },

    async updatePerformance(data) {

        return API.post(
            "/api/admin/performance/update",
            data
        );

    },

    async deletePerformance(id) {

        return API.post(
            "/api/admin/performance/delete",
            {
                id
            }
        );

    },

    async announcement(message) {

        return API.post(
            "/api/admin/announcement",
            {
                message
            }
        );

    },

    async sales() {

        return API.get(
            "/api/admin/sales"
        );

    },

    async members() {

        return API.get(
            "/api/admin/members"
        );

    }

};

window.admin = admin;
