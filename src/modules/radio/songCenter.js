export async function createRequest(
    request,
    env
) {

    const body =
        await request.json();

    const result =
        await env.DB
        .prepare(`
            INSERT INTO song_requests
            (
                name,
                artist,
                song,
                message,
                created_at
            )
            VALUES
            (?, ?, ?, ?, datetime('now'))
        `)
        .bind(
            body.name,
            body.artist,
            body.song,
            body.message
        )
        .run();

    return Response.json({
        success: true,
        id: result.meta.last_row_id
    });

}

export async function sponsorSong(
    request,
    env
) {

    const body =
        await request.json();

    const result =
        await env.DB
        .prepare(`
            INSERT INTO sponsored_songs
            (
                name,
                artist,
                song,
                message,
                amount,
                status,
                created_at
            )
            VALUES
            (?, ?, ?, ?, ?, ?, datetime('now'))
        `)
        .bind(
            body.name,
            body.artist,
            body.song,
            body.message,
            3,
            'pending'
        )
        .run();

    return Response.json({
        success: true,
        id: result.meta.last_row_id
    });

}

export async function todaySponsors(env) {

    const result =
        await env.DB
        .prepare(`
            SELECT *
            FROM sponsored_songs
            WHERE date(created_at)=date('now')
            ORDER BY created_at DESC
        `)
        .all();

    return Response.json(
        result.results
    );

}
