# ADR-007: HTML Single-Page Application als Web-Frontend

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Die Web-Tier der Drei-Tier-Architektur soll eine browserbasierte Benutzeroberfläche
bereitstellen. Das Frontend muss von der Geschäftslogik und der dezentralen
Objektdatenbank getrennt bleiben. Der Browser ist dabei eine nicht vertrauenswürdige
Umgebung und darf keine Datenbankzugriffe oder sicherheitskritischen Entscheidungen
direkt ausführen.

### Kontextdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    Web["Webserver"]
    App["Application Server<br/>Geschäftslogik und APIs"]
    Data["Dezentrale Objektdatenbank"]

    User --> Web
    Web --> App
    App --> Data
```

## Entscheidung

Das Web-Frontend wird als HTML-Single-Page Application (SPA) umgesetzt. Der Webserver
liefert die HTML-, CSS- und JavaScript-Dateien aus. Die SPA stellt die Oberfläche dar
und kommuniziert über HTTPS mit APIs der Anwendungsschicht.

Geschäftsregeln, Authentifizierung und Autorisierung werden serverseitig durchgesetzt.
Die SPA greift nicht direkt auf die Objektdatenbank zu und enthält keine Geheimnisse.
Die Identitäts- und Zugriffsrichtlinien richten sich nach ADR-003; die abgesicherte
Kommunikation zwischen den Diensten nach ADR-004. Diese Entscheidung legt kein
konkretes JavaScript-Framework fest.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    Browser["Browser<br/>HTML-SPA"]
    Web["Webserver<br/>liefert HTML, CSS und JavaScript"]
    App["Application Server<br/>APIs und Geschäftslogik"]
    PEP["Policy Enforcement Point"]
    ODB[("Dezentrale Objektdatenbank")]

    Web -->|liefert SPA-Dateien| Browser
    Browser -->|HTTPS API-Aufrufe| App
    App --> PEP
    PEP --> ODB
```

## Konsequenzen

### Vorteile

- Webserver und Anwendungslogik können unabhängig bereitgestellt und skaliert werden.
- Statische Frontend-Dateien lassen sich effizient ausliefern und zwischenspeichern.
- Die Oberfläche kann nach dem Laden ohne vollständigen Seitenwechsel reagieren.

### Nachteile und Anforderungen

- Der Browser lädt und führt JavaScript aus; ein Fehler oder eine Verzögerung beim
  Laden kann die Nutzung der Anwendung beeinträchtigen.
- XSS und kompromittierte Frontend-Abhängigkeiten können die Benutzersitzung gefährden.
- APIs müssen jede Anfrage unabhängig vom Frontend authentifizieren, autorisieren und
  Eingaben validieren.
- Sicherheitsmaßnahmen wie eine restriktive Content Security Policy, sichere
  DOM-Manipulation und regelmäßige Abhängigkeitsprüfungen sind erforderlich.
- Suchmaschinenoptimierung und der erste Seitenaufbau können zusätzliche Maßnahmen
  wie serverseitiges Rendering oder Vorab-Rendering erfordern.

## Betrachtete Alternativen

- **Serverseitig gerenderte Seiten:** geringere Abhängigkeit von JavaScript im Browser,
  aber stärker an den Webserver gebundene Seitendarstellung.
- **Hybrides Rendering:** kombiniert eine SPA mit serverseitigem oder vorab gerendertem
  Inhalt, erhöht jedoch die Komplexität des Betriebs.

## Betroffene Komponenten

- Webserver: liefert die SPA-Dateien aus.
- Application Server: stellt die APIs bereit und erzwingt Geschäfts- und
  Zugriffsregeln.
- Identity Provider und Zero-Trust-Zugriff: steuern die Anmeldung gemäß ADR-003.

## Zugehörige ADRs

- ADR-001: Drei-Tier-Architektur
- ADR-002: ZTNA und WAF als Zugangspfad
- ADR-003: Identität, MFA und Gerätestatus
- ADR-004: mTLS und Workload-Identitäten
