(() => {
  "use strict";

  const BASE = "/video-game/guides/";

  const guides = [
    {
      title: "Story & Chapters",
      file: "story-guide.html",
      icon: "📖",
      description: "Plot, chapters, poisoning mystery, deadlines and endings."
    },
    {
      title: "Characters",
      file: "characters-guide.html",
      icon: "👥",
      description: "Clay, Big, Pat, relationships and character development."
    },
    {
      title: "Longboard Dancing",
      file: "dancing-guide.html",
      icon: "🛹",
      description: "Dance moves, footwork, combinations and memory challenges."
    },
    {
      title: "Equipment & Repairs",
      file: "equipment-guide.html",
      icon: "🔧",
      description: "Decks, trucks, wheels, bearings, durability and repairs."
    },
    {
      title: "Survival System",
      file: "survival-guide.html",
      icon: "❤️",
      description: "Health, poison, adrenaline, stamina, balance and time."
    },
    {
      title: "Encounters & Choices",
      file: "encounter-guide.html",
      icon: "⚡",
      description: "Events, choices, consequences and branching encounters."
    },
    {
      title: "Locations & Route",
      file: "locations-guide.html",
      icon: "🗺️",
      description: "BeltLine locations, checkpoints, shortcuts and progression."
    },
    {
      title: "Dialogue & Mystery",
      file: "dialogue-guide.html",
      icon: "💬",
      description: "Character dialogue, clues, suspects and secrets."
    },
    {
      title: "Inventory & Power-Ups",
      file: "inventory guide",
      icon: "🎒",
      description: "Items, Pocket Hugs, supplies, equipment and collectibles."
    },
    {
      title: "Images & Animation",
      file: "image-and-animation-guid.hntml",
      icon: "🎨",
      description: "Backgrounds, transparent characters and scene animations."
    },
    {
      title: "Game Engine & Saves",
      file: "game-engine-guide.html",
      icon: "⚙️",
      description: "JavaScript modules, JSON files, game state and saving."
    },
    {
      title: "Testing & Publishing",
      file: "testing-publishing-guide.html",
      icon: "✅",
      description: "Game testing, validation, mobile compatibility and release."
    }
  ];

  const css = document.createElement("style");

  css.textContent = `
    #bw-guides {
      --bg: #101722;
      --panel: #1b2839;
      --border: #35485e;
      --gold: #f5c45d;
      --text: #f3f6fa;
      --muted: #aebccd;

      color: var(--text);
      font-family: Arial, sans-serif;
      width: 100%;
    }

    #bw-guides * {
      box-sizing: border-box;
    }

    #bw-guides .bw-header {
      padding: 28px;
      background: linear-gradient(135deg, #24485c, #121b29);
      border-radius: 14px;
      margin-bottom: 20px;
    }

    #bw-guides h2 {
      color: var(--gold);
      margin: 0 0 10px;
      font-size: 28px;
    }

    #bw-guides p {
      color: var(--muted);
      line-height: 1.6;
    }

    #bw-guides .bw-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
    }

    #bw-guides input {
      flex: 1;
      min-width: 200px;
      padding: 13px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: #0b121c;
      color: white;
    }

    #bw-guides button {
      border: 1px solid var(--border);
      background: #26384d;
      color: white;
      padding: 11px 15px;
      border-radius: 8px;
      cursor: pointer;
    }

    #bw-guides button:hover {
      border-color: var(--gold);
    }

    #bw-guides .bw-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 15px;
    }

    #bw-guides .bw-card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      cursor: pointer;
      transition: transform .2s, border-color .2s;
      text-align: left;
      min-height: 160px;
    }

    #bw-guides .bw-card:hover {
      transform: translateY(-3px);
      border-color: var(--gold);
    }

    #bw-guides .bw-card-icon {
      font-size: 28px;
      margin-bottom: 12px;
    }

    #bw-guides .bw-card-title {
      font-size: 17px;
      font-weight: bold;
      color: white;
    }

    #bw-guides .bw-card-desc {
      color: var(--muted);
      font-size: 13px;
      line-height: 1.5;
      margin-top: 9px;
    }

    #bw-guides .bw-viewer {
      display: none;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }

    #bw-guides .bw-viewer.active {
      display: block;
    }

    #bw-guides .bw-viewer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 14px;
      background: #223449;
    }

    #bw-guides .bw-viewer-title {
      font-weight: bold;
      color: var(--gold);
    }

    #bw-guides iframe {
      display: block;
      width: 100%;
      height: 75vh;
      min-height: 500px;
      border: 0;
      background: #0b101a;
    }

    #bw-guides .bw-hidden {
      display: none !important;
    }

    @media(max-width: 650px) {
      #bw-guides .bw-header {
        padding: 20px;
      }

      #bw-guides .bw-grid {
        grid-template-columns: 1fr;
      }

      #bw-guides iframe {
        height: 75vh;
      }
    }
  `;

  document.head.appendChild(css);

  const root = document.createElement("section");
  root.id = "bw-guides";

  root.innerHTML = `
    <div class="bw-header">
      <h2>BOARDWALK TRAIL</h2>
      <p>Game Development Guides</p>
      <p>All 12 guides for building the complete Boardwalk Trail game.</p>
    </div>

    <div class="bw-toolbar">
      <input
        id="bw-guide-search"
        type="search"
        placeholder="Search development guides..."
      >
    </div>

    <div id="bw-guide-grid" class="bw-grid"></div>

    <div id="bw-guide-viewer" class="bw-viewer">
      <div class="bw-viewer-header">
        <span id="bw-viewer-title" class="bw-viewer-title"></span>

        <div>
          <button id="bw-open-tab">Open New Tab</button>
          <button id="bw-back">Back to Guides</button>
        </div>
      </div>

      <iframe
        id="bw-guide-frame"
        title="Boardwalk Trail Development Guide"
        loading="lazy"
      ></iframe>
    </div>
  `;

  function mount() {
    const target =
      document.getElementById("boardwalk-guides") ||
      document.getElementById("admin-content") ||
      document.getElementById("main-content") ||
      document.querySelector("main");

    if (!target) {
      console.error(
        "Boardwalk Guides: No admin content container found."
      );
      return;
    }

    target.appendChild(root);
    initialize();
  }

  function initialize() {
    const grid = root.querySelector("#bw-guide-grid");
    const viewer = root.querySelector("#bw-guide-viewer");
    const frame = root.querySelector("#bw-guide-frame");
    const search = root.querySelector("#bw-guide-search");
    const title = root.querySelector("#bw-viewer-title");

    let currentURL = "";

    function render(filter = "") {
      grid.replaceChildren();

      const matches = guides.filter(guide =>
        (
          guide.title + " " +
          guide.description
        ).toLowerCase().includes(filter.toLowerCase())
      );

      matches.forEach(guide => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "bw-card";

        const icon = document.createElement("div");
        icon.className = "bw-card-icon";
        icon.textContent = guide.icon;

        const heading = document.createElement("div");
        heading.className = "bw-card-title";
        heading.textContent = guide.title;

        const description = document.createElement("div");
        description.className = "bw-card-desc";
        description.textContent = guide.description;

        card.append(icon, heading, description);

        card.addEventListener("click", () => {
          openGuide(guide);
        });

        grid.appendChild(card);
      });
    }

    function openGuide(guide) {
      currentURL = BASE + encodeURIComponent(guide.file);

      title.textContent = guide.title;
      frame.src = currentURL;

      grid.classList.add("bw-hidden");
      viewer.classList.add("active");
      search.classList.add("bw-hidden");
    }

    function closeGuide() {
      frame.removeAttribute("src");

      viewer.classList.remove("active");
      grid.classList.remove("bw-hidden");
      search.classList.remove("bw-hidden");
    }

    root.querySelector("#bw-back").addEventListener(
      "click",
      closeGuide
    );

    root.querySelector("#bw-open-tab").addEventListener(
      "click",
      () => {
        if (currentURL) {
          window.open(currentURL, "_blank", "noopener,noreferrer");
        }
      }
    );

    search.addEventListener("input", () => {
      render(search.value);
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
