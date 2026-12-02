# ADR-005: Datenbank isolieren und Zugriff begrenzen

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Die Objektdatenbank enthält persistente Anwendungsdaten und besteht aus mehreren
Knoten. Benutzergeräte und Webkomponenten sollen keine direkten Datenbankverbindungen
aufbauen können. Zugriffe der Anwendung müssen auf Identität und erforderliche
Berechtigungen begrenzt werden.

### Kontextdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    Web["Webserver"]
    App["Application Server"]
    NodeA["ODB-Knoten A"]
    NodeB["ODB-Knoten B"]

    User --> Web
    Web --> App
    App --> NodeA
    App --> NodeB
```

## Entscheidung

Die Datenbankknoten werden in einem privaten, vom Benutzer- und Webzugriff getrennten
Netzwerk betrieben. Anwendungszugriffe durchlaufen eine logische Policy-Enforcement-
Schicht, die Dienstidentität und Least-Privilege-Berechtigungen prüft. Die
Zugriffskontrolle muss hochverfügbar umgesetzt und an jedem Datenbankknoten
durchgesetzt werden; der logische DBPEP darf keinen einzelnen Bypass- oder
Ausfallpunkt bilden. Replikation zwischen Datenbankknoten verwendet eine eigene
Workload-Identität gemäß ADR-004.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    App["Application Server"]
    Client["ODB-Client"]
    PEP["Logischer DBPEP<br/>hochverfügbar"]
    NodeA["ODB-Knoten A<br/>privates Netzwerk"]
    NodeB["ODB-Knoten B<br/>privates Netzwerk"]

    App --> Client
    Client -->|mTLS und autorisierter Zugriff| PEP
    PEP -->|Policy Enforcement| NodeA
    PEP -->|Policy Enforcement| NodeB
    NodeA <-->|mTLS-Replikation| NodeB
```

## Konsequenzen

- Browser und Webserver erhalten keinen direkten Datenbankzugriff.
- Jede Datenbankoperation kann an Dienstidentität und Berechtigungen gebunden
  werden.
- Der DBPEP und die Richtlinien müssen hochverfügbar und konsistent betrieben werden.
- Zugriffsversuche, Berechtigungsänderungen und direkte Verbindungsversuche müssen
  zentral protokolliert und überwacht werden.

## Betrachtete Alternativen

- **Direkte Verbindungen von der Anwendung zu den Knoten:** weniger Vermittlung,
  aber Sicherheitsrichtlinien müssten auf jeder Anwendung konsistent umgesetzt werden.
- **Öffentlich erreichbare Datenbankendpunkte:** nicht gewählt, da sie die
  Netzwerkgrenze unnötig erweitern.

## Zugehörige ADRs

- ADR-001: Drei-Tier-Architektur
- ADR-004: mTLS und Workload-Identitäten
- ADR-006: Partitionierung, Replikation und Konsistenz
