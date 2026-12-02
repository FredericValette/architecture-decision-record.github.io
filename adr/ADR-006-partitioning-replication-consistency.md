# ADR-006: Partitionierung, Replikation und Konsistenz

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Die Objektdatenbank soll über mehrere Knoten verteilt werden. Partitionierung
verteilt die Datenverantwortung; Replikation kann Verfügbarkeit und Ausfallschutz
verbessern. Netzwerkunterbrechungen und konkurrierende Schreibvorgänge stellen
Anforderungen an Konsistenz, Konfliktbehandlung und Wiederherstellung.

### Kontextdiagramm

```mermaid
flowchart LR
    Client["ODB-Client"]
    NodeA["ODB-Knoten A"]
    NodeB["ODB-Knoten B"]

    Client --> NodeA
    Client --> NodeB
    NodeA <--> NodeB
```

## Entscheidung

Als Zielbild wird eine hybride Verteilung verwendet: Daten werden partitioniert und
Partitionen auf weiteren Knoten repliziert. Im Diagramm ist P1 auf Knoten A und P2
auf Knoten B primär; jeweils die andere Partition liegt als Replikat vor. Das
konkrete Konsistenzmodell, synchrone oder asynchrone Replikation, Konfliktauflösung,
Quorum und Failover-Regeln sind noch festzulegen, bevor die Lösung produktiv
eingesetzt wird. Replikationsverbindungen werden gemäß ADR-004 mit mTLS abgesichert.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    Client["ODB-Client<br/>Partition ermitteln"]
    subgraph NodeA["ODB-Knoten A"]
        P1["P1 · primär"]
        P2Replica["P2 · Replikat"]
    end
    subgraph NodeB["ODB-Knoten B"]
        P2["P2 · primär"]
        P1Replica["P1 · Replikat"]
    end

    Client --> P1
    Client --> P2
    P1 -->|Replikation · mTLS| P1Replica
    P2 -->|Replikation · mTLS| P2Replica
```

## Konsequenzen

- Partitionierung verteilt Datenhaltung und potenzielle Last über mehrere Knoten.
- Replikation erhöht die Zahl der Datenkopien, verursacht aber zusätzlichen
  Netzwerk- und Speicheraufwand.
- Ohne festgelegtes Konsistenz- und Konfliktmodell sind Schreibverhalten und
  Failover nicht eindeutig definiert.
- Replikationsverzögerung, Datenabweichungen, Knotenverfügbarkeit und
  Wiederherstellbarkeit müssen überwacht und getestet werden.
- Replikate sind kein Ersatz für unabhängige Backups.

## Betrachtete Alternativen

- **Einzelner Datenbankknoten:** einfacher, aber ohne verteilte Verfügbarkeit.
- **Nur Replikation ohne Partitionierung:** mehrere Kopien, aber keine Verteilung
  der primären Datenverantwortung.
- **Nur Partitionierung ohne Replikation:** weniger Replikationsaufwand, aber
  geringere Fehlertoleranz bei Knotenausfall.

## Zugehörige ADRs

- ADR-004: mTLS und Workload-Identitäten
- ADR-005: Datenbank isolieren und Zugriff begrenzen
