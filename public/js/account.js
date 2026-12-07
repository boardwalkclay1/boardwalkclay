// js/account.js

const account = {

    user: null,

    async load() {

        const result =
            await API.get("/api/account/me");

        if (result.success) {

            this.user = result.user;

            APP.user = result.user;

        }

        return result;

    },

    async login(email, password) {

        return API.post(
            "/api/account/login",
            {
                email,
                password
            }
        );

    },

    async register(data) {

        return API.post(
            "/api/account/register",
            data
        );

    },

    async logout() {

        await API.post(
            "/api/account/logout"
        );

        APP.user = null;

        location.href = "/";
    },

    async updateProfile(data) {

        return API.post(
            "/api/account/profile/update",
            data
        );

    },

    async updateAvatar(avatar) {

        return API.post(
            "/api/account/avatar",
            {
                avatar
            }
        );

    },

    async updatePassword(
        currentPassword,
        newPassword
    ) {

        return API.post(
            "/api/account/password",
            {
                currentPassword,
                newPassword
            }
        );

    }

};

window.account = account;
