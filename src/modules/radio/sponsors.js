export async function listSponsors(
    env
) {

    const result =
        await env.DB
        .prepare(`
            SELECT *
            FROM sponsored_songs
            ORDER BY created_at DESC
        `)
        .all();

    return Response.json({
        success: true,
        sponsors: result.results
    });

}

export async function getSponsor(
    id,
    env
) {

    const sponsor =
        await env.DB
        .prepare(`
            SELECT *
            FROM sponsored_songs
            WHERE id = ?
        `)
        .bind(id)
        .first();

    return Response.json({
        success: true,
        sponsor
    });

}

export async function approveSponsor(
    id,
    env
) {

    await env.DB
        .prepare(`
            UPDATE sponsored_songs
            SET
                status = 'approved',
                approved_at = datetime('now')
            WHERE id = ?
        `)
        .bind(id)
        .run();

    return Response.json({
        success: true
    });

}

export async function rejectSponsor(
    id,
    env
) {

    await env.DB
        .prepare(`
            UPDATE sponsored_songs
            SET
                status = 'rejected'
            WHERE id = ?
        `)
        .bind(id)
        .run();

    return Response.json({
        success: true
    });

}

export async function markOwned(
    id,
    env
) {

    await env.DB
        .prepare(`
            UPDATE sponsored_songs
            SET
                exists_in_library = 1
            WHERE id = ?
        `)
        .bind(id)
        .run();

    return Response.json({
        success: true
    });

}

export async function needsPurchase(
    id,
    env
) {

    await env.DB
        .prepare(`
            UPDATE sponsored_songs
            SET
                exists_in_library = 0
            WHERE id = ?
        `)
        .bind(id)
        .run();

    return Response.json({
        success: true
    });

}

export async function pendingSponsors(
    env
) {

    const result =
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
        sponsors: result.results
    });

}
