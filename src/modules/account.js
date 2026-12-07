export async function account(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/account/register":
            return register(request, env);

        case "/api/account/login":
            return login(request, env);

        case "/api/account/logout":
            return logout(request, env);

        case "/api/account/me":
            return me(request, env);

        case "/api/account/profile":
            return profile(request, env);

        default:
            return Response.json({
                success: false,
                message: "Route not found"
            }, { status: 404 });

    }

}

async function register(request, env) {

    const body =
        await request.json();

    return Response.json({
        success: true,
        action: "register"
    });

}

async function login(request, env) {

    return Response.json({
        success: true,
        action: "login"
    });

}

async function logout() {

    return Response.json({
        success: true
    });

}

async function me() {

    return Response.json({
        success: true
    });

}

async function profile() {

    return Response.json({
        success: true
    });

}
