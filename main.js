/**
 * ThemeManager handles theme switching and persistence.
 */
class ThemeManager {
  constructor() {
    this.themeAttribute = "data-theme";
    this.storageKey = "app-theme";
    this.init();
  }

  init() {
    const savedTheme = localStorage.getItem(this.storageKey) || "light";
    this.setTheme(savedTheme);
  }

  setTheme(theme) {
    document.documentElement.setAttribute(this.themeAttribute, theme);
    localStorage.setItem(this.storageKey, theme);
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute(this.themeAttribute);
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    this.setTheme(newTheme);
    return newTheme;
  }

  get currentTheme() {
    return document.documentElement.getAttribute(this.themeAttribute);
  }
}

const themeManager = new ThemeManager();

/**
 * Custom element for a theme toggle button.
 */
class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const isDark = themeManager.currentTheme === "dark";
    this.shadowRoot.innerHTML = `
      <style>
        button {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          color: var(--text-color);
          padding: 0.8rem 1.2rem;
          border-radius: 50px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: var(--card-shadow);
          transition: transform 0.2s, background-color var(--transition-speed);
        }
        button:hover {
          transform: translateY(-2px);
        }
        button:active {
          transform: translateY(0);
        }
        .icon {
          font-size: 1.2rem;
        }
      </style>
      <button>
        <span class="icon">${isDark ? "☀️" : "🌙"}</span>
        <span>${isDark ? "Light Mode" : "Dark Mode"}</span>
      </button>
    `;

    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      themeManager.toggleTheme();
      this.render();
    });
  }
}

customElements.define("theme-toggle", ThemeToggle);

/**
 * Custom element for the Random Number Generator.
 */
class RandomNumberGenerator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          max-width: 400px;
        }
        .card {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          padding: 3rem 2rem;
          border-radius: 24px;
          box-shadow: var(--card-shadow);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: background-color var(--transition-speed), border-color var(--transition-speed);
        }
        h2 {
          margin: 0 0 1.5rem 0;
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-color);
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .display {
          font-size: 5rem;
          font-weight: 800;
          margin-bottom: 2rem;
          color: var(--accent-color);
          font-variant-numeric: tabular-nums;
          transition: color var(--transition-speed);
          text-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        button {
          padding: 1rem 2rem;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          border-radius: 14px;
          background-color: var(--accent-color);
          color: white;
          transition: background-color 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 15px rgba(0, 123, 255, 0.2);
          width: 100%;
        }
        button:hover {
          background-color: var(--accent-hover);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 123, 255, 0.3);
        }
        button:active {
          transform: translateY(0);
        }
      </style>
      <div class="card">
        <h2>Lucky Number</h2>
        <div class="display" id="display">0</div>
        <button id="generateBtn">Generate New Number</button>
      </div>
    `;

    const display = this.shadowRoot.getElementById("display");
    const button = this.shadowRoot.getElementById("generateBtn");

    button.addEventListener("click", () => {
      // Add a simple animation effect
      display.style.opacity = "0.5";
      display.style.transform = "scale(0.95)";
      
      setTimeout(() => {
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        display.textContent = randomNumber;
        display.style.opacity = "1";
        display.style.transform = "scale(1)";
      }, 100);
    });
  }
}

customElements.define("random-number-generator", RandomNumberGenerator);
