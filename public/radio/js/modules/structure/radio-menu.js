class RadioMenu {
    constructor() {
        this.open = false;
        this.build();
        this.bindEvents();
    }

    build() {
        const btn = document.createElement('button');
        btn.id = 'radioMenuBtn';

        btn.innerHTML = `
            <img
                src="/radio/img/puff/puff-music.jpg"
                alt="Menu"
            >
        `;

        document.body.appendChild(btn);

        const drawer = document.createElement('div');
        drawer.id = 'radioDrawer';

        drawer.innerHTML = `
            <div class="radio-menu-content">

                <button data-panel="schedule">Schedule</button>
                <button data-panel="chat">Community Chat</button>
                <button data-panel="requests">Song Requests</button>
                <button data-panel="podcasts">Podcasts</button>
                <button data-panel="shows">Shows</button>
                <button data-panel="events">Events</button>
                <button data-panel="about">About Station</button>
                <button data-panel="settings">Settings</button>

            </div>
        `;

        document.body.appendChild(drawer);

        this.btn = btn;
        this.drawer = drawer;
    }

    bindEvents() {
        this.btn.addEventListener('click', () => {
            this.toggle();
        });

        this.drawer.addEventListener('click', e => {
            const btn = e.target.closest('button[data-panel]');
            if (!btn) return;

            const panel = btn.dataset.panel;

            window.dispatchEvent(
                new CustomEvent('radio:navigate', {
                    detail: panel
                })
            );
        });
    }

    toggle() {
        this.open = !this.open;

        document.body.classList.toggle(
            'radio-menu-open',
            this.open
        );
    }
}

const radioMenu = new RadioMenu();
window.radioMenu = radioMenu;

export default RadioMenu;
