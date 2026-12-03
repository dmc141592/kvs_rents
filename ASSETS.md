# Assets, Quellen & Nutzungsrechte – KVS Rents

Stand: 26.11.2026 · Alle Angaben ohne Gewähr, vor dem Livegang prüfen.

## 1. Firmenlogo KVS Rents
- Original (vom Kunden geliefert, unverändert): `assets-source/brand-original/kvs-rents-logo-original.jpg`
- Web-Versionen: `public/assets/brand/kvs-rents-logo-512.png`, `-256.webp`, `-192.png` sowie `public/favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`
- Bearbeitung: **keine Änderung am Logo**. Der Hintergrund ausserhalb des runden Emblems wurde verlustfrei per Kreismaske transparent gemacht (geprüft: kein Logopixel liegt ausserhalb der Maske). Danach nur skaliert.

## 2. Fahrzeugbilder (`public/assets/cars/<id>.webp`)
Vom Kunden geliefert, **KI-generiert**. Auf der Website werden sie als „KI-Darstellung“ gekennzeichnet und nie als echte Fotos bezeichnet.

| Datei | Modell |
|---|---|
| bmw-m4-f83.webp | BMW M4 Cabrio (F83) |
| porsche-911-gt3.webp | Porsche 911 GT3 |
| mercedes-amg-gt63s.webp | Mercedes-AMG GT 63 S 4-Türer |
| bmw-x6m.webp | BMW X6 M |
| bmw-m3-f80.webp | BMW M3 (F80) |
| audi-rs3.webp | Audi RS3 |
| mercedes-amg-e63s.webp | Mercedes-AMG E63 S |
| mercedes-amg-c63s.webp | Mercedes-AMG C63 S |

- Die Originale (`assets-source/cars-original/*.png`) waren bereits sauber freigestellt. Kanten wurden auf hellem und dunklem Grund geprüft.
- Bearbeitung: auf das Fahrzeug zugeschnitten, auf 1600 px Breite skaliert, WebP (je ca. 145–195 KB).
- Grössen-Logik: Die Breite im Showroom richtet sich nach der realen Fahrzeuglänge (`lengthMm`). Dadurch wirkt der RS3 kürzer und der GT 63 S am längsten. Die Höhe folgt dem Bildseitenverhältnis (der X6 M ist hoch, der GT3 flach). Die Fahranimation ist unverändert.

## 3. Markenlogos (`src/data/brandLogos.ts`)
| Marke | SVG-Quelle |
|---|---|
| BMW, Porsche, Audi | Simple Icons (CC0) |
| Mercedes-AMG (für GT 63 S, E63 S, C63 S) | Simple Icons 16.38.1 `amg`. Simple Icons enthält keinen Mercedes-Stern |

Die SVG-Sammlung steht unter CC0. Die Marken selbst gehören der BMW AG, der Dr. Ing. h.c. F. Porsche AG, der Mercedes-AMG GmbH / Mercedes-Benz Group AG und der AUDI AG. Sie werden nur beschreibend zur Kennzeichnung der Fahrzeuge verwendet, ohne Partnerschaft zu behaupten. Ohne Freigabe: `brandKey` in `vehicles.ts` leeren, dann erscheint ein neutrales Monogramm.

## 4. Technische Daten (Referenzwerte)
Recherchiert aus Hersteller- und Fachquellen (BMW, Porsche, Audi, ADAC, mobile.de, AutoScout24, auto-data.net). Sie gelten für die übliche Variante:
- M4 F83 Cabrio
- 911 GT3 (992)
- AMG GT 63 S 4MATIC+
- X6 M Competition F96
- M3 F80
- RS3 Sportback 8Y
- E63 S W213
- C63 S W205 FL

**Vorläufig.** Sie werden angepasst, sobald KVS Rents Baujahr und Variante der Mietfahrzeuge bestätigt.

## 5. Galerie
Es gibt noch keine Originalfotos. Die Galerie zeigt die KI-Darstellung mit dem Hinweis „KI-generierte Darstellung · Originalfotos folgen“.

## 6. Reifen & Rauch
Beides wird vollständig im Code erzeugt (SVG und Canvas). Es werden keine externen Bilddateien verwendet.
