# ADR-001: Drei-Tier-Architektur

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Die Anwendung umfasst eine Benutzeroberfläche, Geschäftslogik und eine persistente
Datenhaltung. Diese Verantwortlichkeiten und ihre Kommunikationswege sollen getrennt
sein, damit Komponenten unabhängig geschützt, geändert und betrieben werden können.

### Kontextdiagramm

```mermaid
flowchart LR
    User["Benutzer"]
    Web["Web-Tier<br/>Darstellung"]
    App["Anwendungs-Tier<br/>Geschäftslogik"]
    Data["Daten-Tier<br/>Objektdatenbank"]

    User --> Web
    Web --> App
    App --> Data
```

## Entscheidung

Die Architektur wird in ein Web-Tier, ein Anwendungs-Tier und ein Daten-Tier
aufgeteilt. Das Web-Tier nimmt Benutzeranfragen entgegen und stellt die Oberfläche
bereit. Das Anwendungs-Tier führt Geschäftslogik aus. Ausschließlich das
Anwendungs-Tier greift auf das Daten-Tier zu; direkte Datenbankzugriffe aus dem
Browser oder Web-Tier sind nicht vorgesehen.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    subgraph WebTier["Tier 1 — Web"]
        WAF["WAF"]
        WebServer["Webserver"]
        WAF --> WebServer
    end
    subgraph AppTier["Tier 2 — Anwendung"]
        AppServer["Application Server"]
    end
    subgraph DataTier["Tier 3 — Daten"]
        DBPEP["Policy Enforcement Point"]
        ODB[("Objektdatenbank")]
        DBPEP --> ODB
    end

    User --> WAF
    WebServer --> AppServer
    AppServer --> DBPEP
```

## Konsequenzen

- Verantwortlichkeiten und Sicherheitsgrenzen sind klarer.
- Die Tiers können unabhängig skaliert und bereitgestellt werden.
- Zusätzliche Netzwerk- und API-Grenzen müssen abgesichert und überwacht werden.
- Die Trennung allein garantiert keine Sicherheit; jede Schnittstelle muss Identität
  und Berechtigung prüfen.

## Betrachtete Alternativen

- **Monolithische Anwendung:** einfacher zu betreiben, aber weniger klare
  Sicherheits- und Skalierungsgrenzen.
- **Zusätzliche Serviceschichten:** mehr Entkopplung, aber höhere Betriebs- und
  Kommunikationskomplexität.

## Zugehörige ADRs

- ADR-002: ZTNA und WAF als Zugangspfad
- ADR-004: mTLS und Workload-Identitäten
- ADR-005: Datenbank isolieren und Zugriff begrenzen
