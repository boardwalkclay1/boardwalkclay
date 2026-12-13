export async function loadPlayerVisual() {
    try {
        // All small foreground visuals
        const slots = document.querySelectorAll('.visual-slot');

        if (!slots.length) {
            console.warn("Player visuals skipped: no .visual-slot elements found");
            return;
        }

        const response = await fetch('/radio/data/player-visuals.json');
        const config = await response.json();

        const activeKey = config.active;
        const active = config.visuals[activeKey];

        if (!active) {
            console.error("Player visual failed: Active visual missing");
            return;
        }

        // Apply active visual to all slots
        slots.forEach(slot => {
            slot.src = active.src;

            slot.classList.remove('player-rotate');
            if (active.rotate) {
                slot.classList.add('player-rotate');
            }
        });

    } catch (err) {
        console.error('Player visual failed:', err);
    }
}

export default loadPlayerVisual;
