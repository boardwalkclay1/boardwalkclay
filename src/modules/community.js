export async function community(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/community/chat":
            return chat(env);

        case "/api/community/send":
            return send(
                request,
                env
            );

        case "/api/community/notifications":
            return notifications(
                env
            );

        default:

            return Response.json({
                success: false
            });

    }

}

async function chat(env) {

    const messages =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM chat_messages
            ORDER BY created_at DESC
            LIMIT 100
        `)
        .all();

    return Response.json({
        success: true,
        messages:
            messages.results
    });

}

async function send(
    request,
    env
) {

    return Response.json({
        success: true
    });

}

async function notifications(
    env
) {

    return Response.json({
        success: true,
        notifications: []
    });

}
