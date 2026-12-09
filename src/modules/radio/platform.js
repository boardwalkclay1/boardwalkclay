export async function getLibrary(env) {

    const result =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            ORDER BY artist
        `)
        .all();

    return Response.json(
        result.results
    );

}

export async function addSong(
    request,
    env
) {

    const body =
        await request.json();

    const result =
        await env.DB
        .prepare(`
            INSERT INTO songs
            (
                title,
                artist,
                album,
                owned,
                source,
                added_at
            )
            VALUES
            (?, ?, ?, ?, ?, datetime('now'))
        `)
        .bind(
            body.title,
            body.artist,
            body.album || "",
            body.owned || 0,
            body.source || ""
        )
        .run();

    return Response.json({
        success: true,
        id: result.meta.last_row_id
    });

}

export async function analytics(env) {

    const totalSongs =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM songs
        `)
        .first();

    const totalRequests =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM song_requests
        `)
        .first();

    const totalSponsors =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM sponsored_songs
        `)
        .first();

    return Response.json({
        songs:
            totalSongs?.total || 0,

        requests:
            totalRequests?.total || 0,

        sponsors:
            totalSponsors?.total || 0
    });

}
