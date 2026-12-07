// js/commerce.js

const commerce = {

    async tickets() {

        return API.get(
            "/api/commerce/tickets"
        );

    },

    async orders() {

        return API.get(
            "/api/commerce/orders"
        );

    },

    async purchases() {

        return API.get(
            "/api/commerce/purchases"
        );

    },

    async performanceAccess(id) {

        return API.get(
            `/api/commerce/access/${id}`
        );

    },

    async validateTicket(code) {

        return API.post(
            "/api/commerce/validate",
            {
                code
            }
        );

    },

    async history() {

        return API.get(
            "/api/commerce/history"
        );

    }

};

window.commerce = commerce;
