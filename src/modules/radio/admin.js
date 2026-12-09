export async function dashboard(
    env
) {

    const songs =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM songs
        `)
        .first();

    const requests =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM song_requests
        `)
        .first();

    const sponsors =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM sponsored_songs
        `)
        .first();

    const pending =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM sponsored_songs
            WHERE status = 'pending'
        `)
        .first();

    return Response.json({

        success: true,

        stats: {

            songs:
                songs?.total || 0,

            requests:
                requests?.total || 0,

            sponsors:
                sponsors?.total || 0,

            pending:
                pending?.total || 0

        }

    });

}

export async function systemStatus(
    env
) {

    return Response.json({

        success: true,

        modules: {

            radio: true,

            schedule: true,

            playlists: true,

            requests: true,

            sponsors: true,

            community: true,

            library: true,

            analytics: true

        }

    });

}

export async function queue(
    env
) {

    const requests =
        await env.DB
        .prepare(`
            SELECT *
            FROM song_requests
            ORDER BY created_at ASC
            LIMIT 100
        `)
        .all();

    const sponsors =
        await env.DB
        .prepare(`
            SELECT *
            FROM sponsored_songs
            WHERE status = 'pending'
            ORDER BY created_at ASC
        `)
        .all();

    return Response.json({

        success: true,

        requests:
            requests.results,

        sponsors:
            sponsors.results

    });

}

export async function revenue(
    env
) {

    const paid =
        await env.DB
        .prepare(`
            SELECT
                COUNT(*) as totalSponsors
            FROM sponsored_songs
            WHERE status != 'rejected'
        `)
        .first();

    const sponsorCount =
        paid?.totalSponsors || 0;

    return Response.json({

        success: true,

        sponsorCount,

        grossRevenue:
            sponsorCount * 3

    });

}
