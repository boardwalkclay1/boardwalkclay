export async function radio(
    request,
    env,
    url
) {

    switch (url.pathname) {

        case "/api/radio/current":
            return metadata(env);

        case "/api/radio/schedule":
            return schedule(env);

        case "/api/radio/stream":
            return stream(env);

        default:

            return Response.json({
                success: false
            });

    }

}

async function stream(env) {

    return Response.json({
        success: true,
        station: "Boardwalk Radio",
        stream_url:
            env.RADIO_STREAM_URL || ""
    });

}

async function metadata(env) {

    return Response.json({
        success: true,
        now_playing: "Live365 Feed"
    });

}

async function schedule(env) {

    const data =
        await env.db_boardwalk
        .prepare(`
            SELECT *
            FROM radio_schedule
            ORDER BY start_time ASC
        `)
        .all();

    return Response.json({
        success: true,
        schedule: data.results
    });

}
