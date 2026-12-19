# Lab 02: JavaScript ES6 Features

## Aim
To implement core JavaScript ES6 features—`let`, `const`, arrow functions, template literals, destructuring, default parameters, and ES modules (`import`/`export`)—using a **Cloud Microservice Metrics Analyzer** dataset.

---

## ES6 Features Demonstrated
- **`const` and `let`:** `const` is used for fixed references (datasets, functions, thresholds), while `let` is used for values that change (like the running total latency).
- **Arrow Functions (`=>`):** Cleaner, shorter syntax for writing functions and array callbacks (`.map()`, `.filter()`).
- **Destructuring:** Pulls specific fields directly out of each service object (e.g., `{ latencyMs, statusCode }`).
- **Template Literals (`` `...` ``):** Embeds variables cleanly inside strings (e.g., `` `${uptimePct}%` `` and `` `HTTP ${statusCode}` ``).
- **Default Parameters:** Sets a fallback value if none is provided (`latencyThreshold = 200`).
- **ES Modules (`import` / `export`):** Splits the project into clean, reusable files. Enabled by setting `"type": "module"` in `package.json`.

---

## Files in This Folder
- `package.json` – Project configuration file with `"type": "module"` enabled for ES6 imports/exports.
- `metricsData.js` – Exports the `SERVICE_METRICS` array containing sample cloud microservice telemetry (ID, service name, region, latency, HTTP status code, uptime).
- `analyzer.js` – Exports helper functions to calculate average latency, filter unhealthy/high-latency services, and format rows for display.
- `index.js` – Main entry script that imports both modules, runs the analysis, and prints three tables using `console.table()`.
- `docs/output.log` – Saved text copy of the terminal output, captured using `node index.js | tee docs/output.log` so results are viewable right on GitHub.

---

## How to Run This Lab
From inside the `lab-02-es6-features` folder, run:
```bash
node index.js
