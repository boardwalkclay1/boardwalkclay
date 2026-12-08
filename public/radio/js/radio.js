document.addEventListener("DOMContentLoaded", () => {

    console.log("Boardwalk Radio Waves Loaded");

    const schedule = [
        {
            title: "Morning Wave",
            time: "8:00 AM"
        },
        {
            title: "Boardwalk Sessions",
            time: "1:00 PM"
        },
        {
            title: "Late Night Flow",
            time: "9:00 PM"
        }
    ];

    const playlistSection = document.querySelector("#playlists");

    if (!playlistSection) return;

    const upcoming = document.createElement("div");

    upcoming.className = "card-grid";

    schedule.forEach(show => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${show.title}</h3>
            <p>${show.time}</p>
        `;

        upcoming.appendChild(card);

    });

    playlistSection.appendChild(upcoming);

});
