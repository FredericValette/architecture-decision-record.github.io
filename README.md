# Architecture Decision Record — website local




```mermaid
flowchart LR
    User["Benutzergerät"]

    subgraph Access["Zero-Trust-Zugriff"]
        IdP["Identity Provider<br/>MFA · Gerätestatus"]
        ZTNA["ZTNA Access Proxy<br/>Identitäts- und Kontextprüfung"]
        IdP -->|"Identität und Richtlinien"| ZTNA
    end

    User --> ZTNA

    subgraph Web["Tier 1 — Web"]
        WAF["WAF"]
        WebServer["Webserver<br/>Präsentation / Reverse Proxy"]
        WAF --> WebServer
    end

    ZTNA --> WAF

    subgraph App["Tier 2 — Anwendung"]
        AppServer["Application Server<br/>Geschäftslogik"]
        ODBClient["ODB-Client<br/>Partition / Knoten ermitteln"]
        AppServer --> ODBClient
    end

    WebServer -->|"mTLS · nur erlaubte Verbindungen"| AppServer

    subgraph Data["Tier 3 — Daten: dezentrale Objektdatenbank"]
        DBPEP["Policy Enforcement Point<br/>Dienstidentität · Least Privilege"]

        subgraph NodeA["ODB-Knoten A"]
            A["Partition P1 · primär<br/>Partition P2 · Replikat"]
        end

        subgraph NodeB["ODB-Knoten B"]
            B["Partition P2 · primär<br/>Partition P1 · Replikat"]
        end

        DBPEP -->|"Autorisierter Zugriff"| A
        DBPEP -->|"Autorisierter Zugriff"| B
        A <-->|"Replikation · mTLS<br/>Strategie gemäß ADR-006"| B
    end

    ODBClient -->|"mTLS · Workload-Identität"| DBPEP

    subgraph Decisions["Zugehörige ADRs"]
        ADR1["ADR-001<br/>Drei-Tier-Architektur"]
        ADR2["ADR-002<br/>ZTNA und WAF als Zugangspfad"]
        ADR3["ADR-003<br/>Identität, MFA und Gerätestatus"]
        ADR4["ADR-004<br/>mTLS und Workload-Identitäten"]
        ADR5["ADR-005<br/>Datenbank isolieren und Zugriff begrenzen"]
        ADR6["ADR-006<br/>Partitionierung, Replikation und Konsistenz"]
        ADR7["ADR-007<br/>HTML-SPA als Web-Frontend"]
    end

    ADR1 -. ordnet dem Web-Tier zu .-> WebServer
    ADR1 -. ordnet dem Anwendungs-Tier zu .-> AppServer
    ADR1 -. ordnet dem Daten-Tier zu .-> DBPEP

    ADR2 -. kontrolliert Anwendungszugriff .-> ZTNA
    ADR2 -. schützt Web-Einstieg .-> WAF

    ADR3 -. prüft Identität, MFA und Gerätestatus .-> IdP

    ADR4 -. nutzt Workload-Identität und mTLS .-> ODBClient
    ADR4 -. prüft Dienstidentität und Berechtigung .-> DBPEP

    ADR5 -. setzt Zugriffsbeschränkungen durch .-> DBPEP
    ADR5 -. schützt isolierten Datenbankknoten .-> A
    ADR5 -. schützt isolierten Datenbankknoten .-> B

    ADR6 -. legt Partition und Replikatrollen fest .-> A
    ADR6 -. legt Replikation und Konsistenzregeln fest .-> B

    ADR7 -. Webserver liefert SPA-Dateien aus .-> WebServer
    ADR7 -. SPA nutzt Anwendungs-APIs .-> AppServer
```

The published website for the [Architecture Decision
Record](https://github.com/architecture-decision-record/architecture-decision-record)
project: templates, examples, and teamwork guidance for ADRs. Live at
<https://architecture-decision-record.github.io/>.

Built with [SvelteKit](https://svelte.dev/docs/kit) (`@sveltejs/adapter-static`,
fully prerendered) and the [Lily Design System](https://lilydesignsystem.com/)
(headless components, theme/text-size/share pickers). Content is Markdown from
the parent repo's `locales/`, rendered at build time with [marked](https://marked.js.org/).

## Where the content comes from

This directory lives inside the `architecture-decision-record` monorepo, one
level below the repository root. Every page is a locale page: `scripts/sync-locales.mjs`
copies each locale's pages and its root `index.md` (the translated README, the
landing page) from `../locales/<code>/` into `src/content/locales/` and writes
`src/lib/locale-pages.json` and `locale-peers.json`. English is the `en-001`
locale.

**Never hand-edit files under `src/content/`.** Edit `../locales/` instead, then
regenerate:

```sh
pnpm run content   # sync locales, search indexes, llms.txt/json, sitemap.xml
```

## Development

```sh
pnpm install
pnpm run dev       # http://localhost:5173
pnpm run build     # prerenders the full site into build/
pnpm run preview   # serve the production build locally
pnpm run check     # svelte-check
```

## Structure

- `src/content/locales/` : synced Markdown source (see above).
- `src/routes/[locale]/…` : the locale routes (English is `en-001`), prerendered from
  `locales/` via `src/lib/server/locale-pages.js`; `/<locale>/?<query>` is search.
- `src/routes/+page.svelte` : the language router at `/` (reads
  `navigator.languages`, goes to the matching locale route, else `/en-001/`).
  There is no `/en/` site; `/en/…` and the old section URLs (`/guide/`, …) 404.
- `src/lib/components/Header.svelte`, `Footer.svelte`, `SearchResults.svelte` : the site chrome and search results.
- `static/themes/*.css` : the 45 Lily Design System themes, switched at
  runtime by `ThemePicker.svelte`.

## Publishing

This directory is published to its own
[`architecture-decision-record.github.io`](https://github.com/architecture-decision-record/architecture-decision-record.github.io)
repository with `git subtree`, from the parent monorepo's root:

```sh
git subtree push --prefix=architecture-decision-record.github.io \
  git@github.com:architecture-decision-record/architecture-decision-record.github.io.git main
```

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) — present in
this directory so it lands at the *root* of the split-out repository — then
builds and deploys to GitHub Pages on every push to that repository's
`main` branch. For the first deployment, set repository **Settings → Pages
→ Build and deployment → Source → GitHub Actions** on the
`architecture-decision-record.github.io` repository.
