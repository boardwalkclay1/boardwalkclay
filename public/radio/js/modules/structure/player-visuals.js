export async function loadPlayerVisual() {
    try {
        const player = document.getElementById('visualPlayer');
        if (!player) {
            console.error('Player visual failed: #visualPlayer not found');
            return;
        }

        const response = await fetch('/radio/data/players-visuals.json');
        if (!response.ok) {
            throw new Error(`Visuals request failed: ${response.status}`);
        }
        const config = await response.json();
        const entries = Object.entries(config.visuals);
        let index = entries.findIndex(([key]) => key === config.active);

        if (index === -1 || entries.some(([, visual]) => !visual || typeof visual.src !== 'string' || !visual.src.trim())) {
            console.error('Player visual failed: invalid visuals or active visual');
            return;
        }

        const showVisual = () => {
            const visual = entries[index][1];
            player.src = visual.src;
            player.classList.toggle('player-rotate', visual.rotate === true);
        };

        showVisual();
        if (entries.length > 1) {
            window.setInterval(() => {
                index = (index + 1) % entries.length;
                showVisual();
            }, 12000);
        }
    } catch (err) {
        console.error('Player visual failed:', err);
    }
}

export default loadPlayerVisual;
