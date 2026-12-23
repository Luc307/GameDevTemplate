# GameDevTemplate

- **Stack:** Phaser 4, TypeScript, and Vite. Starts with an empty Phaser scene and a responsive canvas.
- **Requirements:** Git, Node.js 24 LTS, and Python 3.10+ with `venv`.
- **Build and tests:** `npm run build` writes to `dist/`. `npm test` runs Playwright in desktop and emulated mobile viewports.
- **GitHub Actions:** Installs the build and test dependencies on the runner and checks the production build.
- **Codex:** GameDev skills and Graphify for code navigation. The local code graph is created during setup and refreshed after commits.
- **Project title:** Edit `<title>` in `index.html`.

## Setup

On GitHub, click **Use this template**, name your repository, and clone it. Run `npm run dev` in the project folder. Before starting Vite, the setup installs missing npm packages, Playwright Chromium, and Graphify, then creates the local code graph and sets up the Git post-commit hook. Run `npm run setup` to do the same without starting the development server.
