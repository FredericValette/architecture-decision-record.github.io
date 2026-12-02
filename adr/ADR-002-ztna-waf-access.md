# ADR-002: ZTNA und WAF als Zugangspfad

- Status: Vorgeschlagen
- Datum: 2026-12-02

## Kontext

Der Zugang zur Anwendung soll nicht allein davon abhängen, ob ein Benutzer ein
Netzwerk erreichen kann. Identität und Zugriffskontext müssen vor dem Zugriff auf die
Webanwendung geprüft werden. Eingehender Webverkehr benötigt außerdem einen
Schutzpunkt gegen unerwünschte oder fehlerhafte Anfragen.

### Kontextdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    Internet["Öffentlicher Netzwerkpfad"]
    Web["Webanwendung"]

    User --> Internet
    Internet --> Web
```

## Entscheidung

Benutzerzugriffe auf die Webanwendung werden über einen ZTNA-Zugangspunkt und
anschließend über eine WAF geführt. Der ZTNA-Zugangspunkt prüft Identität und
Zugriffskontext gemäß ADR-003. Die WAF prüft den eingehenden Webverkehr. Der
Webserver soll nicht über einen parallelen, unkontrollierten Benutzerpfad erreichbar
sein.

### Entscheidungsdiagramm

```mermaid
flowchart LR
    User["Benutzergerät"]
    IdP["Identity Provider"]
    ZTNA["ZTNA Access Proxy"]
    WAF["WAF"]
    Web["Webserver"]
    App["Application Server"]

    User --> ZTNA
    IdP -->|Identität und Richtlinien| ZTNA
    ZTNA --> WAF
    WAF --> Web
    Web --> App
```

## Konsequenzen

- Zugriff wird an Identität und Kontext gebunden statt nur an Netzwerkposition.
- Die WAF bildet einen kontrollierten Eingang für Webanfragen.
- ZTNA und WAF werden zu kritischen Komponenten und benötigen Verfügbarkeits-,
  Konfigurations- und Sicherheitsüberwachung.
- Direkte oder alternative Zugriffspfade müssen durch Netzwerkrichtlinien verhindert
  und regelmäßig überprüft werden.

## Betrachtete Alternativen

- **Direkter öffentlicher Zugriff auf die WAF:** weniger Zugangskomponenten, aber
  keine vorgelagerte kontextbasierte Zugriffskontrolle.
- **VPN:** stellt typischerweise Netzwerkzugriff bereit, statt den Zugriff auf
  einzelne Anwendungen zu beschränken.

## Zugehörige ADRs

- ADR-003: Identität, MFA und Gerätestatus
- ADR-005: Datenbank isolieren und Zugriff begrenzen
