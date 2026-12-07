export async function admin(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/admin/dashboard":
            return dashboard(env);

        case "/api/admin/announcement":
            return announcement(
                request,
                env
            );

        case "/api/admin/performance/create":
            return createPerformance(
                request,
                env
            );

        case "/api/admin/performance/update":
            return updatePerformance(
                request,
                env
            );

        case "/api/admin/performance/delete":
            return removePerformance(
                request,
                env
            );

        default:

            return Response.json({
                success: false
            });

    }

}

async function dashboard(env) {

    const users =
        await env.db_boardwalk
        .prepare(`
            SELECT COUNT(*) total
            FROM users
        `)
        .first();

    return Response.json({
        success: true,
        stats: {
            users:
                users?.total || 0
        }
    });

}

async function announcement(
    request,
    env
) {

    const body =
        await request.json();

    await env.db_boardwalk
        .prepare(`
            INSERT INTO notifications
            (
                message
            )
            VALUES (?)
        `)
        .bind(
            body.message
        )
        .run();

    return Response.json({
        success: true
    });

}

async function createPerformance(
    request,
    env
) {

    const body =
        await request.json();

    await env.db_boardwalk
        .prepare(`
            INSERT INTO performances
            (
                title,
                description,
                event_date
            )
            VALUES (?, ?, ?)
        `)
        .bind(
            body.title,
            body.description,
            body.event_date
        )
        .run();

    return Response.json({
        success: true
    });

}

async function updatePerformance() {

    return Response.json({
        success: true
    });

}

async function removePerformance() {

    return Response.json({
        success: true
    });

}
