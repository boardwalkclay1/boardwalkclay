export async function getFeed(env) {

    const result =
        await env.DB
        .prepare(`
            SELECT *
            FROM community_posts
            ORDER BY created_at DESC
            LIMIT 50
        `)
        .all();

    return Response.json(
        result.results
    );

}

export async function postMessage(
    request,
    env
) {

    const body =
        await request.json();

    const result =
        await env.DB
        .prepare(`
            INSERT INTO chat_messages
            (
                username,
                message,
                created_at
            )
            VALUES
            (?, ?, datetime('now'))
        `)
        .bind(
            body.username,
            body.message
        )
        .run();

    return Response.json({
        success: true,
        id: result.meta.last_row_id
    });

}

export async function getMessages(env) {

    const result =
        await env.DB
        .prepare(`
            SELECT *
            FROM chat_messages
            ORDER BY created_at DESC
            LIMIT 100
        `)
        .all();

    return Response.json(
        result.results
    );

}
