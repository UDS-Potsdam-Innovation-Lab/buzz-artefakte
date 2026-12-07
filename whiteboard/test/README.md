# UI-Test (echte Buzz-Bedienelemente, Mock-Relay)

1. `git -C <buzz-app> worktree add ../buzz-app-v1011 desktop-v1.0.11` und `node_modules` dorthin verlinken.
2. Diesen Ordner als `.wbtest/` in den Worktree kopieren.
3. `npx vite --config .wbtest/vite.config.mjs` (Port 5199), dann `cp .wbtest/run.mjs .wbtest-run.mjs && node .wbtest-run.mjs [dark]`.
Screenshots landen in `~/.buzz/.scratch/wbshots/`.
