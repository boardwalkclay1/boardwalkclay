export async function commerce(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/commerce/tickets":
            return tickets(env);

        case "/api/commerce/orders":
            return orders(env);

        case "/api/commerce/payhip":
            return payhip(
                request,
                env
            );

        case "/api/commerce/validate":
            return validate(
                request,
                env
            );

        default:

            return Response.json({
                success: false
            });

    }

}

async function tickets(env) {

    return Response.json({
        success: true
    });

}

async function orders(env) {

    return Response.json({
        success: true
    });

}

async function payhip(
    request,
    env
) {

    return Response.json({
        success: true
    });

}

async function validate(
    request,
    env
) {

    return Response.json({
        success: true
    });

}
