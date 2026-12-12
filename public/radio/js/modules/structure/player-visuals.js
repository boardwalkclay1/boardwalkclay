export async function loadPlayerVisual() {

    try {

        const response = await fetch(
            '/radio/data/player-visual.json'
        );

        const config = await response.json();

        const active =
            config.visuals[config.active];

        const img =
            document.getElementById(
                'playerVisual'
            );

        img.src = active.src;

        img.classList.remove(
            'player-rotate'
        );

        if (active.rotate) {

            img.classList.add(
                'player-rotate'
            );

        }

    } catch (err) {

        console.error(
            'Player visual failed:',
            err
        );

    }

}

export default visuals;
