export async function currentTrack(env) {

    return Response.json({
        success: true,
        station: "Boardwalk Radio Waves",
        artist: "Unknown Artist",
        title: "Unknown Track",
        album: "",
        artwork: "",
        live: true
    });

}

export async function status(env) {

    return Response.json({
        success: true,
        online: true
    });

}
