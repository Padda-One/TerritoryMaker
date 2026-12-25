<p align="center">
  <img src="public/logo-TerritoryMaker.svg" alt="Territory Maker" width="120" />
</p>

# Territory Maker

**Territory Maker** is an open-source, fully client-side web app that lets you draw geographic territories on a map by mixing road-following segments (via OpenRouteService by default, or Google Directions API optionally) and straight-line segments, then export the result as KML Polygon files ready for use in Google Earth, QGIS, or any GIS tool.

<div align="center">
  <video src="https://github.com/user-attachments/assets/b585b192-0841-433e-9e08-6ddf5bb7a77c" width="300" autoplay muted loop playsinline></video>
</div>

---

## Native New World Scheduler Integration

<img src="public/nws-logo.webp" alt="New World Scheduler" width="48" align="right" />

Territory Maker has first-class support for **[New World Scheduler](https://newworldscheduler.com/)** (NWS), a widely used territory management application.

- **Import NWS CSV** — load territory boundaries directly from a NWS-exported CSV file, including all metadata columns (`TerritoryID`, `CategoryCode`, `Category`, `Number`, `Suffix`, `Area`, `Type`, `Link1`, `Link2`, `CustomNotes1`, `CustomNotes2`, `Boundary`)
- **Edit freely** — split, merge, or edit vertices on any imported territory; all NWS metadata travels with each polygon through every operation
- **Export NWS CSV** — generate an updated CSV with corrected `Boundary` coordinates, ready for direct re-import into NWS
- **Suppression report** — when territories are merged, Territory Maker automatically builds a list of territories to delete or cross-check in NWS, exportable as CSV or Excel (`.xlsx`)

---

## Features

- **Mixed segments** — alternate between 🛣 *Trajet* (road-following) and ✈ *Vol d'oiseau* (straight line) segments for each point you place
- **Polygon closure** — click on the origin point (A) to close the polygon with a semi-transparent fill overlay
- **Tree-view layer panel** — polygons are grouped in folders; one folder per KML import (named after the file), one for drawn polygons; collapse/expand folders; right-click for context menu
- **Folder management** — create, rename, delete folders; drag polygons between folders or reorder them within a folder; per-folder KML export
- **Resizable sidebar** — drag the right edge of the sidebar to any width between 180 px and 600 px; preference persisted across sessions
- **Multi-polygon layers** — draw multiple territories; each appears in its folder; click to select and highlight; active polygon gets a colored border to stand out
- **KML import** — import any KML 2.2 file, including large files (tested: 835 polygons, 1.3 MB); progress bar during import; all polygons from one file share a single color and folder; map automatically fits to the imported area
- **Snap / magnet tool** — 🧲 snap new points onto existing polygon paths to create shared boundaries between adjacent territories
- **Split polygon** — ✂ cut a closed polygon into two by drawing a dividing line (road-following or straight, using the current mode); the two resulting polygons are created in a "territoires enfants" folder; supports Ctrl+Z undo
- **Merge polygons** — ⊕ Ctrl+click two polygons to select them, then click Merge to fuse them into one; uses selective vertex snapping to align shared borders (tolerance 10 m); blocks non-adjacent polygons with an error; supports Ctrl+Z undo
- **Multi-select** — Ctrl+click polygon rows in the layer panel or polygon fills on the map to select multiple polygons; selected polygons are highlighted in amber
- **Waypoint editing** — double-click any existing point to drag it to a new position; adjacent segments are recalculated automatically
- **Coordinate editing** — ✏ edit individual vertices of Zone polygons: drag to move, click to delete, click an edge to insert a new point; double-click directly on a Zone polygon on the map to enter edit mode instantly
- **Sort by point count** — click **⇅ pts** next to the layer filter to sort polygons within each folder by vertex count (descending), making it easy to identify heavy polygons that need simplification
- **Polygon simplification** — ⬡ reduce the number of vertices of a Zone using Douglas-Peucker; each click applies one pass with a progressively larger tolerance; a ↺ restore button appears to revert to the original coordinates; a global "Simplifier les zones" button simplifies all zones at once
- **Dual map backend** — choose between **Google Maps** and **OpenStreetMap** (Leaflet) as the display layer; routing uses OpenRouteService (ORS) by default; Google Directions API is available as an opt-in option in settings
- **App loads immediately in OSM+ORS mode** — no API key required by default; Google Maps display and/or Google Directions routing are opt-in via the ⚙ settings panel
- **Automatic ORS → Google fallback** — if ORS becomes unavailable (quota or auth error) while Google Maps is active, routing silently switches to Google Directions and the picker updates automatically
- **Runtime Google quota handling** — if the shared Google key hits its quota mid-session, a modal prompts for a personal API key; all drawn territories and imported polygons are preserved and restored automatically after the key change
- **App themes** — switch between Dark, Light, and System (follows OS preference) — persisted in `localStorage`
- **Map themes** — independently choose between Dark, Light, Satellite, and Terrain map styles
- **Settings panel** — API key management and appearance settings accessible via the *Paramètres* tab (desktop) or the hamburger menu (mobile); shows only the key status (not the key itself) once a key is stored
- **Mobile & tablet UI** — fully responsive on screens ≤ 768 px: floating left toolbar gives one-tap access to all drawing tools; collapsible transport mode picker; zones bottom sheet; hamburger drawer for settings
- **Step-by-step API key guide** — built-in documentation page at `/documentation` for obtaining and configuring a Google Maps API key
- **FAQ** — dedicated `/faq` page covering common questions (routing oddities, simplification, KML compatibility, API key cost and security, data privacy); includes FAQPage schema for Google rich snippets
- **KML export** — export all polygons at once, per folder, or per polygon from the layer panel; supports copy to clipboard and `.kml` download
- **NWS CSV import/export** — import a NWS-exported CSV file to load territory boundaries alongside all NWS metadata (TerritoryID, Category, Number, Suffix, etc.); edit boundaries freely (split, merge, vertex edit); export a new NWS-compatible CSV with updated boundaries; a suppression report (CSV + Excel) is generated automatically for merge operations to track territories to delete or cross-check in NWS
- **Group recolor** — click the color dot on any folder header to change the color of all polygons in that folder at once (fill overlay + border)
- **Local key storage** — your Google Maps API key stays in `localStorage`, obfuscated with a key derived from browser properties. This prevents casual reading; it does not protect against anyone or any script with access to the browser
- **No backend** — everything runs in your browser; no data is sent to any server other than Google Maps APIs
- **Desktop & mobile** — optimised for desktop (mouse + keyboard) and fully usable on phones and tablets via the responsive toolbar layout

---

## Using Territory Maker

### 1 — Starting a territory

On first launch the map is empty. Click **+ Nouveau** in the *Polygones* panel to start drawing a new territory, or click **⬆ Importer** to import an existing KML file.

The map cursor is a **crosshair** `✛` — click anywhere to place waypoints.

> A hint bar appears at the bottom of the map to guide you while drawing. It disappears once the polygon is closed.

**Choosing the segment type** before each click:

| Toggle | Segment | Result |
|---|---|---|
| 🛣 Trajet | Road-following | Path follows the road network via the Directions API |
| ✈ Vol d'oiseau | Straight line | Direct line between the two points |

You can switch modes between any two waypoints — mixing road and straight segments freely.

### 2 — Close the polygon

Once you have placed **3 or more waypoints**, click the first marker (**A**) to close the polygon. The territory is filled with a semi-transparent overlay.

> To re-open the polygon and continue editing, click **↩ Rouvrir le polygone**.

### 3 — Edit an existing waypoint

**Double-click** any waypoint marker — it gains a **yellow ring** and becomes draggable. Drag to the new position; adjacent segments recalculate automatically.

> **Note for point A:** a single click closes the polygon; double-click enters edit mode (250 ms debounce).

**Undo shortcuts:** click **↩ Supprimer dernier** or press `Ctrl+Z` / `Cmd+Z`.

### 4 — Draw multiple polygons

Once a polygon is closed, click **+ Nouveau** to start a new territory.

The layer panel shows polygons in a **tree-view** organised by folder:
- **📁 Tracés** — contains all manually drawn polygons
- **📁 filename** — one folder per KML import, named after the file

Each polygon row shows:
- A colored dot matching the map
- The polygon name (double-click to rename)
- A status badge: **Tracé** (closed drawn polygon), **En cours** (in progress), or **Zone · N pts** (imported/converted polygon)
- A **⬡** simplify button (Zone polygons only) — reduces vertex count; a **↺** restore button appears after simplification
- A **⬇** download button (closed polygons only)
- A **🗑** delete button

**Folder actions:**
- Click the **▶/▼** chevron (or anywhere on the folder row) to collapse/expand
- Click **⬇** on a folder to export all its closed polygons as one KML file
- **Right-click** anywhere in the panel for a context menu: create folder, rename folder, delete folder, move polygon to another folder
- **Drag** a polygon row to reorder it (insert indicator appears as a green line) or drop it onto a folder header to move it

Click any polygon row — or click directly on the polygon fill on the map — to switch the active polygon. The selected polygon is highlighted with a colored border and stronger fill; others remain visible with a thinner border. Clicking a row in the layer panel also **fits the map view** to that polygon's bounds automatically.

A **⇅ pts** button next to the filter field sorts polygons within each folder by vertex count (descending) — useful for identifying dense polygons before simplifying.

### 5 — Import a KML file

Click **⬆ Importer** in the *Polygones* panel header and select a KML 2.2 file. A progress bar shows import status — large files (800+ polygons) are processed in chunks to keep the UI responsive. The map automatically fits to the imported area when the import completes.

All polygons from the same import share a single color. Coordinate rings are automatically simplified (Douglas-Peucker) for dense geometry.

### 6 — Edit coordinates of a Zone polygon

Select a Zone polygon (badge **Zone · N pts** in the layer panel). The **✏** button appears in the right toolbar.

**Shortcut:** double-click directly on a Zone polygon **on the map** to enter edit mode instantly without going through the toolbar.

Click **✏** to enter coordinate edit mode:
- **Drag** a vertex marker to move it
- **Click** a vertex marker to delete it (requires at least 3 remaining vertices)
- **Click** on the white edge between two vertices to insert a new vertex at that position

Click **⊗** or switch to another polygon to exit edit mode. Modified coordinates are preserved and exported correctly.

> **Drawn polygons (Tracé):** clicking **✏** on a closed drawn polygon opens a two-step confirmation — the road routing is permanently converted to a flat coordinate ring before entering edit mode.

### 7 — Simplify a Zone polygon

Zone polygons (especially those converted from drawn routes) can contain hundreds of vertices. Territory Maker uses the **Douglas-Peucker** algorithm to reduce them:

- Click the **⬡** button in the Zone's layer panel row to apply one simplification pass
- Each subsequent click doubles the tolerance, progressively removing more vertices
- Once satisfied, leave it as-is — a **↺** button appears to restore the original coordinates at any time
- To simplify all Zone polygons at once, click **⬡ Simplifier les zones** in the sidebar (above the KML export button)

> The global "Simplifier les zones" action is permanent and cannot be undone. Per-polygon ↺ restore is always available for individually simplified zones.

### 8 — Snap tool (shared boundaries)

Click the 🧲 button in the right toolbar to activate the snap tool (button turns **amber** when active).

While the snap tool is on, moving the mouse near an existing polygon's path shows a **yellow circle marker** — clicking places the new waypoint exactly on the snapped position, giving you perfectly shared boundaries between adjacent territories.

### 9 — Split a polygon

Select a closed polygon, then click the **✂** button in the right toolbar to enter split mode. The cursor changes to a crosshair and the snap tool activates automatically.

1. Click a point **on the polygon's border** to set the start of the dividing line (a red circle marker appears)
2. Optionally click intermediate points inside the polygon to guide the cut
3. Click another point **on the border** to close the cut — the polygon is immediately replaced by two new polygons named `originalName-1` and `originalName-2`, placed in a **"territoires enfants"** folder (created automatically if needed)

The dividing line uses the **current segment mode** (road-following or straight line) selected in the toolbar.

> **Undo:** press `Ctrl+Z` or click the **↩** undo button in the right toolbar to restore the original polygon.

### 10 — Merge two polygons

1. **Ctrl+click** a second polygon (on its fill or in the layer panel row) while another polygon is already active — both are highlighted in amber and the **⊕** merge button appears in the right toolbar
2. Click **⊕** — the two polygons are fused into one, named `polygon1 - polygon2`

Territory Maker automatically snaps shared border vertices (within 10 m) before merging, so polygons drawn on opposite sides of the same road join cleanly.

> If the two polygons are not adjacent or overlapping, an error message is shown and no change is made.

> **Undo:** press `Ctrl+Z` or click the **↩** undo button.

### 11 — Map provider

Click the map icon button (Google Maps / OpenStreetMap) in the right toolbar to switch the display layer. Your drawn polygons are preserved across switches.

> The map provider toggle controls the display layer only. Routing uses OpenRouteService (ORS) by default; to switch the routing provider, open the ⚙ settings panel and look for the "Calcul d'itinéraires" section.

### 12 — Export

| Button | What it exports |
|---|---|
| **⬇** (polygon row) | That single polygon as a `.kml` file |
| **⬇** (folder row) | All closed polygons in that folder as one `.kml` file |
| **🗺 Exporter la carte** | All closed polygons in a single `.kml` file |

The export panel also offers **📋 Copier** to copy the KML to the clipboard.

Each polygon is exported as a separate `<Placemark>` inside a single KML `<Document>`, with its own style and color.

### 13 — Resize the sidebar

Drag the thin handle on the **right edge of the sidebar** left or right to adjust its width (180 px – 600 px). The width is remembered across sessions.

### 14 — NWS CSV import/export

If you work with NWS (territory management software), Territory Maker can import and export the NWS CSV format directly.

**Import a NWS CSV file:**

Click **⬆ Importer** and select a `.csv` file exported from NWS. Territory Maker reads all 12 NWS columns (`TerritoryID`, `CategoryCode`, `Category`, `Number`, `Suffix`, `Area`, `Type`, `Link1`, `Link2`, `CustomNotes1`, `CustomNotes2`, `Boundary`) and creates one folder per category. Territory names are displayed as `Number-Suffix` (e.g. `1-A`).

**Editing territories:**

Once imported, you can use all standard tools — split, merge, vertex edit, simplify — without losing the NWS metadata. The metadata travels with each polygon through all operations.

**Export a NWS CSV file:**

After editing, click **📋 Exporter CSV (NWS)** (visible only after a NWS CSV import). The exported file contains updated `Boundary` coordinates alongside all original NWS metadata, ready for re-import into NWS.

**Merge workflow — with NWS access:**

When you merge two NWS territories and you have NWS open, Territory Maker asks which territory to keep (select the one with the most recent assignment date). The other territory is added to the suppression report as "to delete in NWS".

**Merge workflow — without NWS access:**

If you don't have NWS open at the time, Territory Maker records both territories as "to cross-check later" with detailed instructions.

**Suppression report:**

Before exporting the CSV, if any merges were performed, a modal shows the list of territories to delete or cross-check. You can download it as CSV or Excel (`.xlsx`), or print it as PDF.

---

## Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) 22.23.4 or later (see `engines` in `package.json`)
- [pnpm](https://pnpm.io/) 12 — pinned by `packageManager: pnpm@12.6.0` (enable via [Corepack](https://nodejs.org/api/corepack.html))
- No API key required for default OSM+ORS mode. A Google Maps API key (**Maps JavaScript API**) is only needed if you want to use Google Maps as the display layer or Google Directions for routing.

### Install & run

```bash
git clone https://github.com/Padda-One/TerritoryMaker.git
cd territory-maker
pnpm install
pnpm dev
```

> **Supply-chain protection** is handled natively by pnpm through `pnpm-workspace.yaml`: `minimumReleaseAge: 4320` only installs versions published for at least 3 days, `blockExoticSubdeps` rejects non-registry sub-dependencies, `trustPolicy: no-downgrade` prevents silent downgrades, and `engineStrict` enforces the `engines` requirements.

Open [http://localhost:4321](http://localhost:4321) in your browser. The app loads immediately in OSM+ORS mode — no API key is required to start using it.

### Build for production

```bash
pnpm build
# Static files are output to dist/
pnpm preview  # preview the production build locally
```

### Tests

```bash
pnpm install
pnpm test        # vitest run — no network access, no browser
pnpm exec vitest # watch mode
```

Tests live in `tests/` and cover the NWS CSV export (`NwsCsvExporter.ts`), the Pages Functions handlers in `functions/api/` (called directly with a fabricated `Request` and an in-memory KV; `fetch` is stubbed to throw), and the pure helpers exported by `MapController.ts`. Known bugs are kept as `it.fails` tests, each with a one-line explanation, until a fix is decided.

---

## Deploying to Cloudflare Pages

Territory Maker is a fully static site (Astro SSG) and deploys to Cloudflare Pages in minutes.

### Via the Cloudflare Dashboard

1. Push your code to a GitHub or GitLab repository.
2. Log in to [Cloudflare Pages](https://pages.cloudflare.com/) and click **Create a project**.
3. Connect your repository.
4. Set the following build settings:

   | Setting | Value |
   |---|---|
   | **Framework preset** | None (or Astro) |
   | **Build command** | `pnpm build` |
   | **Install command** | `pnpm install` |
   | **Build output directory** | `dist` |
   | **Node.js version** | 22 (or later) |

5. Click **Save and Deploy**.

> **ORS_KEY secret:** Add an `ORS_KEY` environment variable (encrypted) with your [OpenRouteService API key](https://openrouteservice.org/) (free, no credit card required) — this enables road routing without any Google key. In the Cloudflare Pages project settings, go to **Settings → Environment variables** and add it as a secret.

### Via Wrangler CLI

```bash
npm install -g wrangler
wrangler pages deploy dist --project-name territory-maker
```

---

## Obtaining a Google Maps API Key

See the built-in guide at `/documentation` for a full step-by-step walkthrough, or follow the summary below.

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (or select an existing one).
3. Navigate to **APIs & Services → Library**.
4. Search for and enable:
   - **Maps JavaScript API**
5. Navigate to **APIs & Services → Credentials**.
6. Click **Create Credentials → API key**.
7. Copy the generated key.

### Restricting your API key (important!)

An unrestricted API key can be used by anyone who finds it in your browser's network traffic. Always restrict your key:

1. In **Credentials**, click on your API key.
2. Under **Application restrictions**, select **HTTP referrers (websites)**.
3. Add your domain(s), e.g.:
   - `https://my-territory-maker.pages.dev/*`
   - `http://localhost:4321/*` (for local development)
4. Under **API restrictions**, select **Restrict key** and choose:
   - Maps JavaScript API
5. Click **Save**.

> **Note:** The Maps JavaScript API requires the key to be present in the browser. Restricting the key to your domain is the primary defence against unauthorised use — see [SECURITY.md](./SECURITY.md) for details.

---

## Project Structure

```
src/
  pages/
    index.astro           Main page (HTML shell + script entry point)
    documentation.astro   Full documentation: usage tutorial + API key guide
    faq.astro             FAQ page (15 questions, FAQPage schema for SEO)
  components/
    ApiKeyManager.ts      AES-GCM obfuscation / localStorage
    MapController.ts      Map init, markers, polylines, multi-polygon, groups, snap, drag-edit, vertex edit, split, merge, undo stack, NWS metadata, group recolor
    SegmentRouter.ts      Directions API or straight-line routing
    KmlExporter.ts        KML Polygon XML construction + multi-polygon export + download
    KmlImporter.ts        KML 2.2 parsing (chunked, Douglas-Peucker simplification)
    NwsCsvImporter.ts     NWS CSV parsing (TerritoryID, Category, Number, Suffix, Boundary)
    NwsCsvExporter.ts     NWS CSV generation + suppression report (CSV + Excel via write-excel-file)
    RouteUI.ts            Application orchestrator (UI, state, tree-view layer panel, sidebar resize, context menu)
  styles/
    global.css            Tailwind v4 + CSS variables (dark & light themes)
public/
  logo-TerritoryMaker.svg        Logo and favicon
  gm.avif                        Google Maps provider icon
  images/tools/pencil.svg        Coordinate edit icon
  images/captures/               FAQ screenshots (trace-bizarre.avif, trace-corrige.avif)
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | [Astro](https://astro.build/) 7 (SSG) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 via `@tailwindcss/vite` |
| Language | TypeScript (strict) |
| Maps display | Google Maps JavaScript API v3 **or** [Leaflet](https://leafletjs.com/) + OpenStreetMap |
| Routing | [OpenRouteService](https://openrouteservice.org/) (ORS) — default; Google Directions API — opt-in |
| Geometry | Haversine formula (local implementation) |
| Polygon geometry | [`@turf/union`](https://turfjs.org/) v7 — polygon union for the Merge operation |
| Excel export | [write-excel-file](https://gitlab.com/catamphetamine/write-excel-file) — suppression report for NWS merge operations |
| Crypto | Web Crypto API (built-in browser API) |
| Bundler | Vite (via Astro) |
| Package manager | [pnpm](https://pnpm.io/) 12 — pinned via `packageManager`, with supply-chain rules in `pnpm-workspace.yaml` |
| Deployment | Cloudflare Pages (static) |

---

## License

MIT — see [LICENSE](./LICENSE) for details.

---

## Questions & Support

Have a question or found a bug? [Open an issue on GitHub](https://github.com/Padda-One/TerritoryMaker/issues) — it's the best way to get help, and the discussion benefits the whole community.

---

Made with ❤️ by [Paddaone](https://paddaone.com/)
