# Project Network Graph (offline, zero-dep)

Server:  node network-graph-server.js   ->   http://127.0.0.1:5000
Open:    project-network-graph.html (double-click works — fully self-contained, no CDN, no d3)

Data-driven: edit `graph-data.json` to add/remove projects or change ports; the
HTML reads it when served over HTTP. Opened directly as a file (file://) it falls
back to embedded data, so double-click still works with no server.

## All projects (13)

Legend: kind · port · database · notes

### Point of sale (POS)
 - INFINITY-POS        :13000  db=pos.db   cloudflared · Android companion · 302 categories
 - LORRAINE-TRADERS    :12000  db=pos.db   cloudflared · retail shop
 - STECHEM-CHEMIST     :3300   db=pos.db   cloudflared · pharmacy
 - cyber-pos           :13000  (local)     offline retail POS (C:\Users\psamir\Documents\Default Project)

### Web systems
 - school-system       :3100   db=school.db
 - hospital-system     :3210   db=hospital.db

### Android / mobile
 - ai-assistant        :3750   APK + web
 - kazi-kit            :3751   APK + web  (moved off 3750 to avoid clash)
 - mtaapos             :3001   APK        (web API needs Postgres + packages; APKs work)

### Tooling
 - infinity-offline-suite  :5100   launcher + live dashboard for the whole suite
 - project-network-graph   :5000   this graph

### Assets only (no runnable server on this machine)
 - pos-system          :3000   only cloudflared leftovers
 - clothing-pos        :4000   only a tunnel log (ClothPrint)

## Port clashes to know about
 - 3750: ai-assistant and kazi-kit originally both wanted it; kazi-kit is now 3751.
 - 13000: INFINITY POS and Cyber POS share it; run one at a time.

## Start the graph
 - Direct:  double-click `project-network-graph.html`
 - Server:  `node network-graph-server.js`  ->  http://127.0.0.1:5000
 - Watchdog:`node network-graph-watchdog.js` (auto-restarts the server every 8s if it stops)

## Designs (all offline, no CDN/d3)
 - `project-network-graph-force.html`    DEFAULT at `/` — force-directed, draggable, pan/zoom, project + branch nodes
 - `project-network-graph.html`          classic radial graph (kept intact)   -> /project-network-graph.html
 - `project-network-graph-branches.html` branch-detail tree (13 projects, 104 branches) -> /project-network-graph-branches.html
   (branch types: server, ui, android, db, tunnel, ops, licensing, builds)

## Layout
 - `graph-data.json`             the 13 projects (drives the graph + force designs)
 - `graph-branches.json`         projects + their branches (drives the branch design)
 - `network-graph-server.js`     tiny static server (no dependencies)
 - `network-graph-watchdog.js`   keeps the server alive

## APK / build folders (not separate projects)
 - `D:\Default Project\INFINITY-POS\android`        Android build for INFINITY POS
 - `D:\Default Project\Infinity-POS-APK`            APK build output
 - `D:\Default Project\Infinity-POS-APK.stale-20260926`  stale APK build (package name `mtaapos`)
 - `D:\Default Project\INFINITY-POS-update`         images only
 - `D:\Default Project\infinity-offline-suite\apks` bundled APKs (ai-assistant, kazi-kit, mtaapos)
