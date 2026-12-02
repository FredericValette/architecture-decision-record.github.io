# ADR-003: Identität, MFA und Gerätestatus

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Zero-Trust-Zugriff setzt voraus, dass Benutzeridentität und relevante
Gerätesignale geprüft werden. Eine erfolgreiche Anmeldung allein darf nicht
automatisch uneingeschränkten Zugriff auf Anwendung und Daten gewähren.

### Kontextdiagramm

```mermaid
flowchart LR
    User["Benutzer"]
    Device["Benutzergerät"]
    App["Geschützte Anwendung"]
    User --> Device
    Device --> App
```

## Entscheidung

Ein zentraler Identity Provider verwaltet die Benutzeranmeldung und unterstützt
Mehr-Faktor-Authentifizierung. Der ZTNA-Zugangspunkt berücksichtigt Identität,
MFA-Status und Gerätestatus bei der Zugriffsentscheidung. Die Anwendungsschicht
prüft Identität und Berechtigung zusätzlich für jede API-Anfrage; ein erfolgreicher
ZTNA-Zugriff ersetzt keine fachliche Autorisierung.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    IdP["Identity Provider<br/>MFA und Gerätesignale"]
    ZTNA["ZTNA<br/>Zugriffsentscheidung"]
    WAF["WAF"]
    Web["Webserver"]
    App["Application Server<br/>API-Autorisierung"]

    User --> ZTNA
    IdP -->|Identität, MFA, Gerätestatus| ZTNA
    ZTNA --> WAF
    WAF --> Web
    Web --> App
```

## Konsequenzen

- Benutzerzugriffe können anhand zentral verwalteter Identitäts- und Gerätesignale
  kontrolliert werden.
- Anmeldung und Autorisierung müssen getrennt behandelt werden.
- Ausfälle oder Fehlkonfigurationen des Identity Providers können den Zugriff
  beeinträchtigen.
- Anmeldeereignisse, MFA-Änderungen, Richtlinienentscheidungen und auffällige
  Anmeldeversuche müssen protokolliert und überwacht werden.

## Betrachtete Alternativen

- **Nur Netzwerkbasierte Zugriffskontrolle:** berücksichtigt Benutzeridentität und
  Gerätestatus nicht ausreichend.
- **Lokale Benutzerkonten je Komponente:** erschweren zentrale Richtlinien,
  Überwachung und Kontenlebenszyklus.

## Zugehörige ADRs

- ADR-002: ZTNA und WAF als Zugangspfad
- ADR-004: mTLS und Workload-Identitäten
- ADR-007: HTML Single-Page Application als Web-Frontend
