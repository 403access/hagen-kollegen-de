# Angebot

**Relaunch der Website hagen-kollegen.de**

| | |
| --- | --- |
| **Anbieter** | [Name / Firma], [Straße], [PLZ Ort], [Telefon], [E-Mail] |
| **Angebotsnummer** | 2026-11-HK-01 |
| **Datum** | 30. November 2026 |
| **Gültig bis** | 30. Dezember 2026 |
| **Kunde** | HAGEN-KOLLEGEN Rechtsanwälte, Frauengraben 12, 89073 Ulm |

---

## 1. Ausgangslage

Die Website `hagen-kollegen.de` besteht aus einem Frameset, das um das Jahr 2001
mit Adobe GoLive erstellt und 2018 zuletzt strukturell bearbeitet wurde. Die
Prüfung der öffentlich abrufbaren Seite hat ergeben:

* Die Startseite enthält **keinen indexierbaren Text** – Suchmaschinen sehen nur
  772 Byte Frameset-Markup. Für „Rechtsanwalt Ulm" oder „Baurecht Ulm" ist die
  Kanzlei daher praktisch nicht auffindbar.
* Auf mobilen Geräten ist die Seite **nicht nutzbar**: kein Viewport, feste
  590-Pixel-Tabelle, 12-Pixel-Schrift. Inhalte werden abgeschnitten.
* Das **Impressum erfüllt die gesetzlichen Anforderungen nicht**: Rechtsform und
  Vertretungsberechtigte fehlen, die angegebene USt-IdNr. hat kein gültiges
  Format, die Berufsordnung verweist auf die **seit 2004 aufgehobene BRAGO**,
  der Link zur Bundesrechtsanwaltskammer führt ins Leere, Angaben zur
  Berufshaftpflicht fehlen, Günzburg ist nicht aufgeführt.
* Die **Datenschutzerklärung besteht aus einem Satz** und erfüllt Art. 13 DSGVO
  nicht.
* Zwei Berufsbezeichnungen sind irreführend („Rechtsanwältin für Strafrecht",
  „Fachanwalt für Baurecht und Architektenrecht").
* TLS 1.0/1.1 sind aktiv, HSTS fehlt, es gibt keinen DMARC-Eintrag – E-Mails im
  Namen der Kanzlei sind fälschbar.
* Die Zweitdomain **`baurecht-ulm.de` ist derzeit nicht erreichbar** (404,
  selbstsigniertes Zertifikat). Dort ist eine andere USt-IdNr. hinterlegt als auf
  der Hauptseite – eine der beiden Angaben ist falsch.

Die vollständige, mit Messwerten belegte Analyse liegt diesem Angebot als
Dokument bei (`01-analysis.md`) und ist Grundlage der folgenden Leistungen.

---

## 2. Ziel

Eine Website, die

1. bei Google für die eigenen Rechtsgebiete und Standorte gefunden wird und
   KI-Assistenten klare, strukturierte Informationen über Kanzlei, Team und
   Rechtsgebiete erhalten,
2. auf jedem Gerät in wenigen Sekunden lesbar ist und zur Kontaktaufnahme führt,
3. rechtlich belastbar ist – Impressum, Datenschutz und Berufsrecht,
4. ohne Content-Management-System und ohne laufende Lizenzkosten auskommt.

---

## 3. Leistungsumfang

| Nr. | Leistung | Ergebnis |
| --- | --- | --- |
| 1 | **Analyse und Konzept** | Dokumentierte Ist-Analyse mit Messwerten, Seitenstruktur, Inhaltsplan, technisches Konzept |
| 2 | **Corporate Identity** | Auf Basis des bestehenden Auftritts: Logo als Vektordatei, Marke, Farb- und Typografiesystem, Anwendungsregeln |
| 3 | **Design** | Startseite, fünf Rechtsgebiete-Seiten, Teamübersicht und drei Profile, Kontakt, Rechtstexte, Fehlerseite – responsiv ab 320 px |
| 4 | **Umsetzung** | 17 HTML-Seiten in klarem, semantischem HTML und einer CSS-Datei; kein Framework, kein Build-Schritt, kein CMS |
| 5 | **Inhalte** | Texte für Startseite, Kanzlei, fünf Rechtsgebiete und Kontakt; Überarbeitung der Anwaltsprofile; SEO-Titel und -Beschreibungen für alle Seiten |
| 6 | **Rechtstexte** | Struktur und Formulierung für Impressum (§ 5 DDG, § 18 MStV, DL-InfoV), Datenschutz (Art. 13 DSGVO) und Barrierefreiheitserklärung; Kennzeichnung der Angaben, die nur die Kanzlei liefern kann |
| 7 | **Barrierefreiheit** | WCAG 2.2 AA: Tastaturbedienung, Kontraste, Alternativtexte, Skalierbarkeit, Formularbeschriftung |
| 8 | **Technisches SEO** | Eindeutige Titel, Beschreibungen, Canonicals, Sitemap, robots.txt mit Crawler-Policy, 301-Weiterleitungen aller Altadressen |
| 9 | **AI-Suchmaschinen-Grundlagen** | Verknüpfter Entity-Graph (`LegalService`, `Person`, `Service`, `FAQPage`), 40–60-Wort-Antwortblöcke, FAQ-Struktur, optionales Herkunftsfeld im Kontaktformular, Messkonzept für KI-Antworten |
| 10 | **Qualitätssicherung** | Automatische Prüfung von HTML, Links, Inhalten, strukturierten Daten und Lighthouse-Budget; dokumentierte Ergebnisse (Lighthouse mobil 100/100/100/100) |
| 11 | **Deployment** | Konfiguration für den bestehenden Host, Bereitstellungsskript, Rauchtest, Rollback-Anleitung |
| 12 | **Übergabe** | Dokumentation (Aufbau, Wartung, Änderungsanleitung), Übergabegespräch (60 Minuten), Übergabe aller Zugänge und Dateien |

Die AI-Suchmaschinen-Grundlagen sind im Festpreis enthalten. Google-Business-Profile,
die Bestätigung der Standortdaten (NAP) und die juristische Freigabe der
Antworttexte sind Voraussetzungen für lokale Sichtbarkeit; das GBP-Setup ist als
Option kalkuliert.

**Nicht enthalten** sind: Fotoproduktion, englische Sprachversion, Online-Terminbuchung,
Mandantenportal, Newsletter, laufende Betreuung (siehe Optionen), bezahlte Werbung,
eigenständige KI-Sichtbarkeitskampagnen sowie Rechtsberatung im Einzelfall.

---

## 4. Preis

| Position | Preis |
| --- | ---: |
| Relaunch wie beschrieben (Pauschale) | **7.900 € netto** |
| **Gesamt** | **7.900 € netto** zzgl. gesetzlicher Umsatzsteuer |

**Zahlungsplan**

| Meilenstein | Anteil | Betrag |
| --- | ---: | ---: |
| Auftragserteilung | 40 % | 3.160 € |
| Abnahme Design und Inhaltsstruktur | 40 % | 3.160 € |
| Livegang | 20 % | 1.580 € |

Zahlungsziel: 14 Tage nach Rechnungsstellung.

---

## 5. Optionen (separat beauftragbar)

| Option | Preis | Anmerkung |
| --- | ---: | --- |
| **Porträtfotografie** (3 Personen, ein Termin in Ulm, Nutzungsrechte) | 1.200 € netto | Empfohlen; aktuelle Bilder haben 55–492 px |
| **Englische Sprachversion** (5 Kernseiten, übersetzt und geprüft) | 1.900 € netto | Sinnvoll bei internationaler Bau- und Immobilienklientel |
| **Betreuung** (monatlich: Updates, TLS- und Backup-Kontrolle, 1 Stunde Inhaltsänderungen, Reporting) | 89 € netto/Monat, 12 Monate | Kündbar mit 3 Monaten Frist |
| **Zusätzliche Inhaltsseiten** (z. B. Fachartikel, Standortseite Günzburg) | 290 € netto je Seite | Nach Aufwand, vorab abgestimmt |
| **Google-Business-Profil** für beide Standorte einrichten und optimieren | 450 € netto | Einmalig, inklusive NAP-Abgleich; Voraussetzung für lokale KI-Antworten |
| **Domain-Konsolidierung** `baurecht-ulm.de` (301, CMS-Kündigung begleiten) | 350 € netto | Verhindert, dass alte Links ins Leere laufen |

---

## 6. Zeitplan

| Woche | Schritt | Mitwirkung der Kanzlei |
| --- | --- | --- |
| 1 | Kickoff, Freigabe Struktur, Abgleich offener Angaben | 60 Minuten Videokonferenz |
| 2 | Design und Inhalte, erste Vorschau | Freigabe Design |
| 3 | Umsetzung, Rechtstexte, Qualitätssicherung | Prüfung der Rechtstexte |
| 4 | Staging, Abnahme, Livegang | Abnahme, Freigabe Livegang |

Voraussetzung: Die unter Ziffer 7 genannten Angaben liegen bis Ende Woche 1 vor.
Bei Verzögerungen verschiebt sich der Zeitplan entsprechend.

---

## 7. Mitwirkung der Kanzlei

| Angabe | Warum | Bis |
| --- | --- | --- |
| Rechtsform und vertretungsberechtigte Personen | Pflichtangabe § 5 DDG | Woche 1 |
| Gültige USt-IdNr. (oder Bestätigung, dass keine vorliegt) | Pflichtangabe | Woche 1 |
| Versicherer, Anschrift und Geltungsbereich der Berufshaftpflicht | Pflichtangabe § 2 DL-InfoV | Woche 1 |
| Bestätigung der Fachanwaltstitel; Einordnung „Strafrecht" bei Sophia Hagen | Berufsrecht § 43b BRAO | Woche 1 |
| Status des Standorts Günzburg (Niederlassung, Terminbüro, Korrespondenzadresse) | Impressum, lokale Auffindbarkeit | Woche 1 |
| Verantwortlicher nach § 18 Abs. 2 MStV | Pflichtangabe | Woche 1 |
| Freigabe der Texte für die fünf Rechtsgebiete | Berufsrechtliche Verantwortung | Woche 3 |
| Porträts, falls Option Fotografie gewünscht | Darstellung | Woche 2 |

---

## 8. Konditionen

* Alle Preise netto zzgl. gesetzlicher Umsatzsteuer.
* Das Angebot ist 30 Tage gültig.
* Rechte an Entwürfen, Quellcode und Grafiken gehen nach vollständiger Zahlung
  auf die Kanzlei über. Verwendete Schriften stehen unter der SIL Open Font
  License und dürfen weitergegeben werden.
* Die Kanzlei erhält den vollständigen Quellcode; es besteht keine Bindung an
  den Anbieter.
* Gewährleistung: 12 Monate auf die vertragsgemäße Funktion. Fehler werden
  innerhalb von fünf Werktagen behoben.
* Änderungswünsche nach Abnahme werden nach Aufwand zu 95 €/Stunde abgerechnet,
  jeweils nach vorheriger Freigabe.

---

## 9. Warum dieses Vorgehen

1. **Keine Abhängigkeit.** Kein CMS, kein Baukasten, keine Lizenz. Die Website
   besteht aus Dateien, die jede Webagentur und jeder IT-Dienstleister warten
   kann.
2. **Keine Datenschutzbaustelle.** Keine Cookies, keine externen Schriften,
   keine Tracker – deshalb kein Cookie-Banner und keine Drittanbieter im
   Datenschutz.
3. **Überprüfbar.** Jede Änderung durchläuft automatische Prüfungen; die
   Lighthouse-Werte sind Teil der Abnahme, nicht ein Versprechen.
4. **Anschlussfähig an KI-Antworten.** Die Seite ist so strukturiert, dass
   Suchmaschinen und KI-Assistenten Kanzlei, Personen, Rechtsgebiete und häufige
   Fragen eindeutig zuordnen können – ohne separate „GEO"-Dateien oder
   Marketing-Tricks.

---

## 10. Annahme

Bitte bestätigen Sie das Angebot durch Unterschrift oder eine kurze E-Mail mit
dem Betreff „Annahme Angebot 2026-11-HK-01".

| | Kanzlei | Anbieter |
| --- | --- | --- |
| Ort, Datum | | |
| Unterschrift | | |

---

*Anlagen: Analyse (`01-analysis.md`), Konzept (`02-concept.md`),
Vorher-Nachher-Vergleich (`03-comparison.md`). Die AI-Suchmaschinen-Analyse
(`09-seo-aeo-geo-llmo.md`) und der Umsetzungsbericht
(`10-search-visibility-implementation.md`) liegen auf Wunsch bei.*
