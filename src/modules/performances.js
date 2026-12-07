export async function performances(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/performances":
            return list(env);

        case "/api/performances/featured":
            return featured(env);

        case "/api/performances/upcoming":
            return upcoming(env);

        case "/api/performances/comment":
            return comment(request, env);

        case "/api/performances/like":
            return like(request, env);

        default:
            return Response.json({
                success: false
            });
    }

}

async function list(env) {

    const data =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM performances
            ORDER BY event_date DESC
        `)
        .all();

    return Response.json({
        success: true,
        items: data.results
    });

}

async function featured(env) {

    const item =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM performances
            WHERE featured = 1
            LIMIT 1
        `)
        .first();

    return Response.json({
        success: true,
        item
    });

}

async function upcoming(env) {

    return Response.json({
        success: true
    });

}

async function comment() {

    return Response.json({
        success: true
    });

}

async function like() {

    return Response.json({
        success: true
    });

}
