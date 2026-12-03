/**
 * ============================================================
 *  KVS RENTS – FAHRZEUGFLOTTE (zentrale Datenquelle)
 * ============================================================
 *  KUNDENDATEN (Stand 26.11.2026, Instagram @kvs.rents):
 *   - Modellliste und Reihenfolge der acht Fahrzeuge
 *
 *  VORLÄUFIGE REFERENZWERTE (bitte mit den echten Fahrzeugpapieren abgleichen):
 *   - `specs`: Herstellerangaben der jeweils genannten Referenzvariante
 *     (`referenceVariant`). Baujahr, Leistungsstufe (z. B. Competition) und
 *     Getriebe der tatsächlichen Mietfahrzeuge sind noch nicht bekannt.
 *     Quellen: siehe ASSETS.md / README.
 *
 *  OFFEN / PLATZHALTER:
 *   - `pricePerDay`: null = "Preis auf Anfrage". Echte Tagespreise hier
 *     eintragen (CHF), dann rechnet die Website automatisch Totalpreise.
 *
 *  Bilder:
 *   - `showroomImage`: KI-generierte, freigestellte Showroom-Grafik
 *     (public/assets/cars/<id>.webp). KEINE Originalfotos der Mietfahrzeuge.
 *   - `imageAspect`: Breite/Höhe der zugeschnittenen Grafik (für die Skalierung)
 *   - `lengthMm`: Fahrzeuglänge der Referenzvariante – damit erscheinen die
 *     Fahrzeuge im Showroom im richtigen Grössenverhältnis zueinander.
 *   - Echte Fotos: src/data/gallery.ts
 * ============================================================
 */

export type VehicleCategory = 'CABRIO' | 'SPORT' | 'GT' | 'SUV' | 'LIMOUSINE' | 'KOMPAKT';

/** Silhouetten-Typ für die Platzhaltergrafik (nur sichtbar, falls ein Bild fehlt). */
export type PlaceholderBody = 'midengine' | 'coupe' | 'rearengine' | 'wedge' | 'hatch';

export interface VehicleSpecs {
  powerPs: number;
  zeroToHundred: number; // Sekunden
  topSpeed: number; // km/h
  transmission: string;
  drive: string;
  seats: number;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  /** Vollständiger Name, z. B. "BMW M4 F83" */
  displayName: string;
  /** Schlüssel in BRAND_LOGOS (src/data/brandLogos.ts) */
  brandKey: string;
  /** Kurzes Monogramm als Fallback, falls kein Logo hinterlegt ist. */
  brandMonogram: string;
  category: VehicleCategory;
  /** Variante, auf die sich die technischen Referenzwerte beziehen */
  referenceVariant: string;
  /** CHF pro Tag – null = Preis auf Anfrage (noch keine Kundenpreise) */
  pricePerDay: number | null;
  currency: 'CHF';
  specs: VehicleSpecs;
  showroomImage?: string;
  imageAspect?: number;
  lengthMm: number;
  placeholder: { body: PlaceholderBody; color: string; accent: string };
  /** DEMO: Auslastung für die generierten Demo-Buchungen im Kalender (0–1). */
  demoUtilisation: number;
}

const img = (id: string) => `${import.meta.env.BASE_URL}assets/cars/${id}.webp`;

const raw: Omit<Vehicle, 'displayName' | 'currency'>[] = [
  {
    id: 'bmw-m4-f83',
    brand: 'BMW',
    model: 'M4 F83',
    brandKey: 'bmw',
    brandMonogram: 'BM',
    category: 'CABRIO',
    referenceVariant: 'BMW M4 Cabrio (F83), 431 PS, M DKG',
    pricePerDay: null,
    specs: { powerPs: 431, zeroToHundred: 4.4, topSpeed: 250, transmission: '7-Gang DKG', drive: 'RWD', seats: 4 },
    showroomImage: img('bmw-m4-f83'),
    imageAspect: 2.232,
    lengthMm: 4671,
    placeholder: { body: 'coupe', color: '#1b1c1f', accent: '#0b0b0c' },
    demoUtilisation: 0.4,
  },
  {
    id: 'porsche-911-gt3',
    brand: 'Porsche',
    model: '911 GT3',
    brandKey: 'porsche',
    brandMonogram: 'PO',
    category: 'SPORT',
    referenceVariant: 'Porsche 911 GT3 (992), PDK',
    pricePerDay: null,
    specs: { powerPs: 510, zeroToHundred: 3.4, topSpeed: 318, transmission: '7-Gang PDK', drive: 'RWD', seats: 2 },
    showroomImage: img('porsche-911-gt3'),
    imageAspect: 2.572,
    lengthMm: 4573,
    placeholder: { body: 'rearengine', color: '#8e9296', accent: '#2a2c2f' },
    demoUtilisation: 0.5,
  },
  {
    id: 'mercedes-amg-gt63s',
    brand: 'Mercedes-AMG',
    model: 'GT 63 S',
    brandKey: 'amg',
    brandMonogram: 'AMG',
    category: 'GT',
    referenceVariant: 'Mercedes-AMG GT 63 S 4MATIC+ 4-Türer Coupé (X 290)',
    pricePerDay: null,
    specs: { powerPs: 639, zeroToHundred: 3.2, topSpeed: 315, transmission: '9G MCT', drive: 'AWD', seats: 4 },
    showroomImage: img('mercedes-amg-gt63s'),
    imageAspect: 2.435,
    lengthMm: 5054,
    placeholder: { body: 'coupe', color: '#4a4c50', accent: '#1d1e20' },
    demoUtilisation: 0.45,
  },
  {
    id: 'bmw-x6m',
    brand: 'BMW',
    model: 'X6 M',
    brandKey: 'bmw',
    brandMonogram: 'BM',
    category: 'SUV',
    referenceVariant: 'BMW X6 M Competition (F96)',
    pricePerDay: null,
    specs: { powerPs: 625, zeroToHundred: 3.8, topSpeed: 250, transmission: '8-Gang Auto.', drive: 'AWD', seats: 5 },
    showroomImage: img('bmw-x6m'),
    imageAspect: 2.054,
    lengthMm: 4948,
    placeholder: { body: 'hatch', color: '#1f2023', accent: '#0b0b0c' },
    demoUtilisation: 0.35,
  },
  {
    id: 'bmw-m3-f80',
    brand: 'BMW',
    model: 'M3 F80',
    brandKey: 'bmw',
    brandMonogram: 'BM',
    category: 'LIMOUSINE',
    referenceVariant: 'BMW M3 Limousine (F80), 431 PS, M DKG',
    pricePerDay: null,
    specs: { powerPs: 431, zeroToHundred: 4.1, topSpeed: 250, transmission: '7-Gang DKG', drive: 'RWD', seats: 5 },
    showroomImage: img('bmw-m3-f80'),
    imageAspect: 2.353,
    lengthMm: 4671,
    placeholder: { body: 'coupe', color: '#55585d', accent: '#222326' },
    demoUtilisation: 0.38,
  },
  {
    id: 'audi-rs3',
    brand: 'Audi',
    model: 'RS3',
    brandKey: 'audi',
    brandMonogram: 'AU',
    category: 'KOMPAKT',
    referenceVariant: 'Audi RS 3 Sportback (8Y)',
    pricePerDay: null,
    specs: { powerPs: 400, zeroToHundred: 3.8, topSpeed: 250, transmission: '7-Gang S tronic', drive: 'AWD', seats: 5 },
    showroomImage: img('audi-rs3'),
    imageAspect: 2.276,
    lengthMm: 4389,
    placeholder: { body: 'hatch', color: '#55585d', accent: '#222326' },
    demoUtilisation: 0.3,
  },
  {
    id: 'mercedes-amg-e63s',
    brand: 'Mercedes-AMG',
    model: 'E63 S',
    brandKey: 'amg',
    brandMonogram: 'AMG',
    category: 'LIMOUSINE',
    referenceVariant: 'Mercedes-AMG E 63 S 4MATIC+ Limousine (W 213)',
    pricePerDay: null,
    specs: { powerPs: 612, zeroToHundred: 3.4, topSpeed: 300, transmission: '9G MCT', drive: 'AWD', seats: 5 },
    showroomImage: img('mercedes-amg-e63s'),
    imageAspect: 2.27,
    lengthMm: 4993,
    placeholder: { body: 'coupe', color: '#3a3c40', accent: '#18191b' },
    demoUtilisation: 0.42,
  },
  {
    id: 'mercedes-amg-c63s',
    brand: 'Mercedes-AMG',
    model: 'C63 S',
    brandKey: 'amg',
    brandMonogram: 'AMG',
    category: 'LIMOUSINE',
    referenceVariant: 'Mercedes-AMG C 63 S Limousine (W 205, Facelift)',
    pricePerDay: null,
    specs: { powerPs: 510, zeroToHundred: 4.0, topSpeed: 250, transmission: '9G MCT', drive: 'RWD', seats: 5 },
    showroomImage: img('mercedes-amg-c63s'),
    imageAspect: 2.128,
    lengthMm: 4757,
    placeholder: { body: 'coupe', color: '#1b1c1f', accent: '#0b0b0c' },
    demoUtilisation: 0.36,
  },
];

export const VEHICLES: Vehicle[] = raw.map((v) => ({ ...v, displayName: `${v.brand} ${v.model}`, currency: 'CHF' }));

/** Längstes Fahrzeug der Flotte – Bezugsgrösse für die Showroom-Skalierung. */
export const MAX_LENGTH_MM = Math.max(...VEHICLES.map((v) => v.lengthMm));

export const getVehicleById = (id: string) => VEHICLES.find((v) => v.id === id);
