export async function loadPlayerVisual() {
    try {
        const response = await fetch('/radio/data/player-visuals.json');
        const config = await response.json();

        if (!config?.visuals || config.visuals.length === 0) {
            console.error("Player visual failed: No visuals in JSON");
            return;
        }

        const active = config.visuals[config.active];
        if (!active) {
            console.error("Player visual failed: Active index invalid");
            return;
        }

        const img = document.getElementById('visualPlayer');
        if (!img) {
            console.error("Player visual failed: #visualPlayer not found");
            return;
        }

        img.src = active.src;

        img.classList.remove('player-rotate');
        if (active.rotate) {
            img.classList.add('player-rotate');
        }

    } catch (err) {
        console.error('Player visual failed:', err);
    }
}

export default loadPlayerVisual;
