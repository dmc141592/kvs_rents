# KVS Rents – Sportwagenvermietung · Website-Prototyp

```bash
npm install
npm run dev           # http://localhost:5173
npm run build         # Produktions-Build nach dist/ (für Render: Publish Directory = dist)
npm run build:single  # alles in einer HTML-Datei (dist-single/index.html)
```

Stack: React 18 · TypeScript · Vite · Motion for React · Lucide · CSS (Container Queries)

Reifen: SVG-Ebenen in Seitenansicht (¼ sichtbar), GPU-Rotation. Rauch: Canvas 2D mit prozeduralen Texturen in 3 Ebenen. Auf schwachen Geräten und Mobile wird automatisch eine leichtere Variante genutzt. Bei `prefers-reduced-motion` stehen Reifen und Rauch still.

## Was ist echt, was ist Demo?

| Kategorie | Inhalt |
|---|---|
| **Kundendaten (KVS Rents)** | Name „KVS Rents“, Logo, Instagram @kvs.rents, Slogan/Bio („Autovermietung · Kurz- & Langzeitmiete · MO–SO 24h · Buchung per DM“), Fahrzeugauswahl (8 Modelle) |
| **Recherchierte Referenzwerte** | PS, 0–100, Vmax, Getriebe, Antrieb, Sitze. Markiert als „Referenzwerte, je nach Baujahr“, weil Baujahr/Ausstattung der Mietfahrzeuge noch unbekannt sind |
| **Demo-Daten** | Verfügbarkeitskalender (deterministisch generiert), Buchungsabschluss (Referenz `KVS-DEMO-…`, nichts wird gesendet) |
| **Offen / Platzhalter** | Tagespreise („Preis auf Anfrage“), Zusatzfahrer-Preis, Baujahre/Varianten, Originalfotos, E-Mail, Telefon, Adresse |

## Struktur
```
src/
  data/brand.ts                   Firmendaten KVS Rents (Instagram, Kontakt – leere Felder = nicht angezeigt)
  data/vehicles.ts                Flotte (8 Modelle, Specs, Preis-Slots = null)
  data/gallery.ts                 Galerie: echte Fotos ('rental') vs. KI-Darstellung ('illustration')
  data/brandLogos.ts              Markenlogos BMW / Porsche / Mercedes-AMG / Audi
  services/availabilityService.ts DEMO-Verfügbarkeit – Backend-Schnittstelle
  services/bookingService.ts      DEMO-Anfrage + Preisberechnung (null-sicher)
  lib/wheelController.ts          Reifen-/Rauch-Steuerung (6-s-Intro + Hover)
  components/                     Header (Logo + Instagram), Showroom, Kalender, Buchung, Reifen, Rauch …
public/assets/cars/<id>.webp      Showroom-Bilder (freigestellt, 1600 px)
public/assets/brand/              KVS-Rents-Logo (512 PNG, 256 WebP, 192 PNG)
assets-source/                    unveränderte Originale (Logo + 8 Fahrzeugbilder) – nicht ausgeliefert
```

## Später ersetzen
| Was | Wo |
|---|---|
| Tagespreise | `src/data/vehicles.ts` → `pricePerDay` (Zahl in CHF statt `null`) |
| Zusatzfahrer-Preis | `src/services/bookingService.ts` → `EXTRA_DRIVER_PER_DAY` |
| E-Mail / Telefon / Adresse | `src/data/brand.ts` (erscheinen automatisch im Kontaktbereich) |
| Echte Fotos | `public/assets/gallery/<id>/…` + Eintrag in `src/data/gallery.ts` → Button heisst dann „Echte Fotos ansehen“ |
| Baujahr / genaue Variante | `src/data/vehicles.ts` → `referenceVariant` und Specs |
| Verfügbarkeit / Buchung | `availabilityService.ts`, `bookingService.ts` gegen API austauschen |

Details zu Bildern, Logos und Rechten: `ASSETS.md`.
