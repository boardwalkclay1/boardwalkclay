export async function getSchedule(env) {

    const result = await env.DB
        .prepare(`
            SELECT *
            FROM schedules
            ORDER BY start_time
        `)
        .all();

    return Response.json(result.results);

}

export async function getPlaylists(env) {

    const result = await env.DB
        .prepare(`
            SELECT *
            FROM playlists
            ORDER BY name
        `)
        .all();

    return Response.json(result.results);

}

export async function getUpcomingShows(env) {

    const result = await env.DB
        .prepare(`
            SELECT *
            FROM shows
            WHERE active = 1
            ORDER BY start_time
        `)
        .all();

    return Response.json(result.results);

}
