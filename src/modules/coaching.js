export async function coaching(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/coaching/packages":
            return packages(env);

        case "/api/coaching/book":
            return book(request, env);

        case "/api/coaching/cancel":
            return cancel(request, env);

        case "/api/coaching/sessions":
            return sessions(request, env);

        case "/api/coaching/review":
            return review(request, env);

        default:

            return Response.json({
                success: false,
                message: "Route not found"
            });

    }

}

async function packages(env) {

    const data =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM coaching_packages
            ORDER BY price ASC
        `)
        .all();

    return Response.json({
        success: true,
        packages: data.results
    });

}

async function book(request, env) {

    const body =
        await request.json();

    await env.db_boardwalk
        .prepare(`
            INSERT INTO coaching_sessions
            (
                user_id,
                package_id,
                session_date,
                notes
            )
            VALUES (?, ?, ?, ?)
        `)
        .bind(
            body.user_id,
            body.package_id,
            body.session_date,
            body.notes || ""
        )
        .run();

    return Response.json({
        success: true
    });

}

async function cancel() {

    return Response.json({
        success: true
    });

}

async function sessions(env) {

    const data =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM coaching_sessions
            ORDER BY session_date DESC
        `)
        .all();

    return Response.json({
        success: true,
        sessions: data.results
    });

}

async function review() {

    return Response.json({
        success: true
    });

}
