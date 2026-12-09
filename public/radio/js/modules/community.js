const community = {

    posts: [],

    messages: [],

    async init() {

        return true;

    },

    async getFeed() {

        const response =
            await fetch(
                "/api/community/feed"
            );

        return response.json();

    },

    async getChat() {

        const response =
            await fetch(
                "/api/chat"
            );

        return response.json();

    },

    async sendMessage(message) {

        const response =
            await fetch(
                "/api/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            message
                        })
                }
            );

        return response.json();

    }

};

export default community;
