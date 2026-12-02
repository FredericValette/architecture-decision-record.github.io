# ADR-004: mTLS und Workload-Identitäten

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Die Tiers und Datenbankknoten kommunizieren über Netzwerkgrenzen. Verschlüsselung
allein bestätigt nicht ausreichend, welcher Dienst die Verbindung aufbaut. Auch
Replikationsverbindungen zwischen ODB-Knoten benötigen authentifizierte Endpunkte.

### Kontextdiagramm

```mermaid
flowchart LR
    Web["Webserver"]
    App["Application Server"]
    PEP["Policy Enforcement Point"]
    NodeA["ODB-Knoten A"]
    NodeB["ODB-Knoten B"]

    Web --> App
    App --> PEP
    PEP --> NodeA
    PEP --> NodeB
    NodeA <--> NodeB
```

## Entscheidung

Dienst-zu-Dienst-Verbindungen werden mit gegenseitiger TLS-Authentifizierung
(mTLS) abgesichert. Jede Workload erhält eine überprüfbare Dienstidentität.
Richtlinien begrenzen, welche Identitäten miteinander kommunizieren dürfen.
Das gilt auch für Replikationsverbindungen zwischen ODB-Knoten. Benutzer- und
Geräteidentitäten aus ADR-003 werden davon getrennt behandelt.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    Web["Webserver<br/>Workload-Identität"]
    App["Application Server<br/>Workload-Identität"]
    PEP["DB Policy Enforcement Point"]
    NodeA["ODB-Knoten A<br/>Workload-Identität"]
    NodeB["ODB-Knoten B<br/>Workload-Identität"]

    Web -->|mTLS| App
    App -->|mTLS| PEP
    PEP -->|mTLS| NodeA
    PEP -->|mTLS| NodeB
    NodeA <-->|mTLS-Replikation| NodeB
```

## Konsequenzen

- Verbindungen sind verschlüsselt und beide Endpunkte werden authentifiziert.
- Zertifikate oder vergleichbare Identitätsnachweise müssen sicher ausgestellt,
  rotiert und widerrufen werden.
- Fehlgeschlagene Authentifizierungen, unerwartete Workload-Identitäten und
  auslaufende Zertifikate müssen überwacht werden.
- mTLS ersetzt keine Autorisierung auf Dienst- oder Datenebene.

## Betrachtete Alternativen

- **Einseitiges TLS:** schützt die Verbindung, authentifiziert aber den Client nicht
  auf dieselbe Weise.
- **Vertrauen aufgrund des Netzwerkstandorts:** bietet keine belastbare
  Dienstidentität und ist nicht ausreichend für Zero Trust.

## Zugehörige ADRs

- ADR-001: Drei-Tier-Architektur
- ADR-003: Identität, MFA und Gerätestatus
- ADR-005: Datenbank isolieren und Zugriff begrenzen
- ADR-006: Partitionierung, Replikation und Konsistenz
