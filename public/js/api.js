// js/api.js

const API = {

    async get(url) {

        try {

            const response = await fetch(url, {
                credentials: "include"
            });

            return await response.json();

        } catch (error) {

            console.error(error);

            return {
                success: false,
                error: error.message
            };

        }

    },

    async post(url, data = {}) {

        try {

            const response = await fetch(url, {

                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)
            });

            return await response.json();

        } catch (error) {

            console.error(error);

            return {
                success: false,
                error: error.message
            };

        }

    },

    async put(url, data = {}) {

        try {

            const response = await fetch(url, {

                method: "PUT",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)
            });

            return await response.json();

        } catch (error) {

            console.error(error);

            return {
                success: false,
                error: error.message
            };

        }

    },

    async delete(url) {

        try {

            const response = await fetch(url, {

                method: "DELETE",

                credentials: "include"
            });

            return await response.json();

        } catch (error) {

            console.error(error);

            return {
                success: false,
                error: error.message
            };

        }

    }

};

window.API = API;
