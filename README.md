# SECE Faculty Timetable Dashboard

A responsive, static timetable viewer for CSE (AI & ML) faculty at Sri Eshwar College of Engineering.

## Features
- Faculty-wise weekly timetable across the five source sections.
- Class-wise timetable view for II AIML A/B, III AIML A/B and IV AIML.
- Monday–Saturday schedule with seven periods per day.
- Quick search, session statistics, responsive layout and print support.
- No framework, build step, database or API key required.

## Run locally
The timetable data is stored as a gzip-compressed Base64 text file to keep the repository lightweight. Modern browsers provide the `DecompressionStream` API used by the app.

Run a local web server from the project folder:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then save.
4. Wait for the Pages deployment to finish.

## Data source and accuracy notes
The dataset was transcribed from the uploaded workbook `TT 2026-27 Even - 04.12.2026.xlsx` (sheets: II AIML A, II AIML B, III AIML A, III AIML B and IV AIML). The workbook provides class timetables and course-level Faculty Incharge allocations rather than a separate faculty timetable. Faculty views are derived by matching timetable subject labels to those allocations. Lab sessions listing multiple faculty appear for each listed faculty member. Please verify allocations with the department before operational use.

## Important
This is a timetable viewer, not a secure institutional login system. It does not provide authentication or access control. Do not publish confidential personal or institutional data without permission.

## Files
- `index.html` — dashboard layout
- `styles.css` — responsive styling
- `app.js` — filtering and timetable rendering
- `data.json.gz.b64` — compressed timetable dataset