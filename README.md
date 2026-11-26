# AUC Clinic Walkthrough

First-person walkthrough of the Accelerated Urgent Care clinic, built from the AUC Design Intent Package (Example 2, sheet A-1.1).

Static site with no build step. Vercel serves this folder as is at https://auc.srvlab.ai.

| File | What it is |
|---|---|
| `index.html`, `app.js` | The viewer (three.js) |
| `clinic.gltf.json` | The model |
| `clinic.json` | Rooms, doors, finishes and collision data |
| `lm0.png` | Baked lighting |
| `tex/` | Textures |
| `vercel.json` | Tells search engines not to index the site |
