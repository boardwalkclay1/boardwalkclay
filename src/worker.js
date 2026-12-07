import { account }
from "./modules/account.js";

import { performances }
from "./modules/performances.js";

import { community }
from "./modules/community.js";

import { commerce }
from "./modules/commerce.js";

import { coaching }
from "./modules/coaching.js";

import { radio }
from "./modules/radio.js";

import { admin }
from "./modules/admin.js";

export default {

    async fetch(
        request,
        env
    ) {

        const url =
            new URL(request.url);

        if (
            url.pathname.startsWith(
                "/api/account"
            )
        ) {
            return account(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/performances"
            )
        ) {
            return performances(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/community"
            )
        ) {
            return community(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/commerce"
            )
        ) {
            return commerce(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/coaching"
            )
        ) {
            return coaching(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/radio"
            )
        ) {
            return radio(
                request,
                env,
                url
            );
        }

        if (
            url.pathname.startsWith(
                "/api/admin"
            )
        ) {
            return admin(
                request,
                env,
                url
            );
        }

        return Response.json({
            success: false,
            message: "API route not found"
        }, {
            status: 404
        });

    }

};
