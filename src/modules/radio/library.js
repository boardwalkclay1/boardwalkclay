// src/modules/radio/library.js

/**
 * Boardwalk Radio Waves
 * Music Library Management
 */

export async function getLibrary(env) {

    const results =
        await env.DB
        .prepare(`
            SELECT
                *
            FROM songs
            ORDER BY
                artist ASC,
                title ASC
        `)
        .all();

    return Response.json({
        success: true,
        count: results.results.length,
        songs: results.results
    });

}

export async function getSong(
    id,
    env
) {

    const song =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            WHERE id = ?
        `)
        .bind(id)
        .first();

    if (!song) {

        return Response.json(
            {
                success: false,
                error: "Song not found"
            },
            {
                status: 404
            }
        );

    }

    return Response.json({
        success: true,
        song
    });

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
            INSERT INTO songs (
                title,
                artist,
                album,
                genre,
                artwork,
                duration,
                source,
                owned,
                purchase_price,
                notes,
                created_at,
                updated_at
            )
            VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                datetime('now'),
                datetime('now')
            )
        `)
        .bind(
            body.title || "",
            body.artist || "",
            body.album || "",
            body.genre || "",
            body.artwork || "",
            body.duration || 0,
            body.source || "",
            body.owned ? 1 : 0,
            body.purchase_price || 0,
            body.notes || ""
        )
        .run();

    return Response.json({
        success: true,
        id: result.meta.last_row_id
    });

}

export async function updateSong(
    request,
    env,
    id
) {

    const body =
        await request.json();

    await env.DB
        .prepare(`
            UPDATE songs
            SET
                title = ?,
                artist = ?,
                album = ?,
                genre = ?,
                artwork = ?,
                duration = ?,
                source = ?,
                owned = ?,
                purchase_price = ?,
                notes = ?,
                updated_at = datetime('now')
            WHERE id = ?
        `)
        .bind(
            body.title,
            body.artist,
            body.album,
            body.genre,
            body.artwork,
            body.duration,
            body.source,
            body.owned ? 1 : 0,
            body.purchase_price,
            body.notes,
            id
        )
        .run();

    return Response.json({
        success: true,
        id
    });

}

export async function deleteSong(
    id,
    env
) {

    await env.DB
        .prepare(`
            DELETE FROM songs
            WHERE id = ?
        `)
        .bind(id)
        .run();

    return Response.json({
        success: true,
        deleted: id
    });

}

export async function searchLibrary(
    search,
    env
) {

    const results =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            WHERE
                title LIKE ?
                OR artist LIKE ?
                OR album LIKE ?
                OR genre LIKE ?
            ORDER BY artist ASC
            LIMIT 100
        `)
        .bind(
            `%${search}%`,
            `%${search}%`,
            `%${search}%`,
            `%${search}%`
        )
        .all();

    return Response.json({
        success: true,
        search,
        count: results.results.length,
        songs: results.results
    });

}

export async function ownedSongs(
    env
) {

    const results =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            WHERE owned = 1
            ORDER BY artist ASC
        `)
        .all();

    return Response.json({
        success: true,
        count: results.results.length,
        songs: results.results
    });

}

export async function neededSongs(
    env
) {

    const results =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            WHERE owned = 0
            ORDER BY artist ASC
        `)
        .all();

    return Response.json({
        success: true,
        count: results.results.length,
        songs: results.results
    });

}

export async function exists(
    artist,
    title,
    env
) {

    const song =
        await env.DB
        .prepare(`
            SELECT *
            FROM songs
            WHERE
                lower(artist) =
                lower(?)
            AND
                lower(title) =
                lower(?)
            LIMIT 1
        `)
        .bind(
            artist,
            title
        )
        .first();

    return Response.json({
        success: true,
        exists: !!song,
        song
    });

}

export async function stats(
    env
) {

    const total =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM songs
        `)
        .first();

    const owned =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM songs
            WHERE owned = 1
        `)
        .first();

    const needed =
        await env.DB
        .prepare(`
            SELECT COUNT(*) as total
            FROM songs
            WHERE owned = 0
        `)
        .first();

    const investment =
        await env.DB
        .prepare(`
            SELECT
                COALESCE(
                    SUM(purchase_price),
                    0
                ) as total
            FROM songs
        `)
        .first();

    return Response.json({

        success: true,

        totalSongs:
            total?.total || 0,

        ownedSongs:
            owned?.total || 0,

        neededSongs:
            needed?.total || 0,

        totalInvestment:
            investment?.total || 0

    });

}
