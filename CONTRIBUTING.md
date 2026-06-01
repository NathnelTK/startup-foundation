# 🤝 Contributing to Founder Arena AI

First off, thank you for considering contributing to Founder Arena AI! 🎉 It is contributors like you that can take this platform to another level.

Founder Arena AI is completely open-source and structured with a simple, high-performance tech stack (Vanilla JS, CSS variables, HTML5, and Supabase/Gemini API integrations) to keep it as accessible and lightweight as possible. 

---

## 🗺️ Codebase Overview

Before diving in, here is a quick overview of how the repository is structured:

- **`index.html`**: The main user interface, including the Glassmorphic sections, form inputs, modals, and templates.
- **`style.css`**: Styling sheets leveraging modern CSS Custom Properties (variables), grid/flex layouts, glassmorphic styles, and fluid animations.
- **`app.js`**: Client-side application controller managing UI events, local storage integration, history, state management, and interaction flows.
- **`ai-engine.js`**: Core analytical brain containing both the local **Heuristics Scoring Engine** (math algorithms, regulatory checkers, offline commentaries) and the **Google Gemini LLM Integration** (`gemini-2.5-flash`).

---

## 🚀 How to Get Started

### 1. Fork and Clone the Repository
1. Fork the project on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/startup-foundation.git
   cd startup-foundation
   ```

### 2. Run a Local Development Server
Because the project uses modern ES Modules (`type="module"` in JS scripts), running directly from the filesystem (double-clicking the HTML file) will cause CORS security blocks. Run a simple local HTTP server instead:

- **Using Python (Recommended):**
  ```bash
  python -m http.server 8000
  ```
  Then, open your browser and navigate to `http://localhost:8000`.

- **Using Node.js (`http-server`):**
  ```bash
  npm install -g http-server
  http-server -p 8000
  ```

- **Using VS Code Live Server Extension:**
  Simply click **Go Live** on the bottom status bar in VS Code.

### 3. API Key Setup
Open the local application in your browser, click on the **API Settings** gear/icon, and enter your Google Gemini API key to test dynamic, AI-powered startup roasts and interactive investor defense rounds. If you don't have a key, the app will run locally in offline-first **Heuristics Demo Mode**.

---

## 🛠️ Contribution Workflow

We categorize our issues with specific labels to make finding tasks easier for you:

*   🏷️ `good first issue`: Ideal for beginners looking to make their first contribution.
*   🏷 `help wanted`: Open issues that need community support or specific expertise.
*   🏷 `UI improvements`: Tasks focused on enhancing responsiveness, styling, accessibility, and visual aesthetics.
*   🏷 `bug fixes`: Fixing functional bugs or edge-case calculations.
*   🏷 `feature requests`: Developing new modules, charts, calculations, or local payment api guidelines.

### Step-by-Step workflow:

1. **Find or Create an Issue:** 
   Check the [GitHub Issues](https://github.com/NathnelTK/startup-foundation/issues) page or create a new one using our customized templates. Leave a comment expressing your interest in working on it.
   
2. **Create a Local Branch:**
   Always create a descriptive branch for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   # OR for bugs
   git checkout -b bugfix/issue-description
   ```

3. **Implement Your Changes:**
   Write clean, well-documented code adhering to our coding guidelines (see below).

4. **Test Your Changes:**
   - Double-check that your JS changes do not break offline Heuristics Mode.
   - Run console audits in your browser to verify there are no uncaught exceptions.
   - Test UI styling across different viewport dimensions (mobile responsive safety).

5. **Commit Your Code:**
   Keep your commits descriptive and atomic:
   ```bash
   git commit -m "feat: add regional licensing checklist to operational roadmap"
   ```

6. **Push and Submit a Pull Request:**
   Push to your fork and submit a Pull Request (PR) to the main repository. 
   - Write a clear PR description detailing what was changed and referencing the issue number (e.g., `Closes #12`).

---

## 📐 Coding Guidelines & Standards

To ensure consistency and ease of maintenance, please follow these guidelines:

### 🎨 CSS & Styling
- **Glassmorphism**: Ensure all new cards or modals follow the project's glassmorphic visual style (using `backdrop-filter: blur()`, semi-transparent borders, and deep gradients).
- **CSS Variables**: Always use the predefined custom variables in `style.css` (e.g., `--primary`, `--text-light`, `--glass-bg`) for consistent branding.
- **Responsiveness**: Use flexbox, grid, and fluid CSS media queries to guarantee support on screens ranging from small smartphones up to ultrawide monitors.

### ⚡ JavaScript
- **Keep it Vanilla**: Do not add external framework dependencies (like React, Vue, jQuery, or Tailwind) unless explicitly requested and approved.
- **Modular Code**: Keep functions single-purpose and export/import clean modules where possible.
- **Error Safety**: Wrap API fetch calls in robust `try...catch` blocks and ensure gracefull UI state fallbacks (e.g., showing a friendly notification when the Gemini API quota is exceeded).

---

## 📜 Code of Conduct
We are dedicated to building an inclusive, encouraging, and collaborative community. Please be respectful, welcoming, and supportive of all contributors, regardless of experience level.

Let's build something amazing together! 🚀
