/**
 * ============================================================
 *  GALERIE-BILDER PRO FAHRZEUG
 * ============================================================
 *  Drei Bildtypen werden bewusst getrennt und in der Galerie
 *  unterschiedlich gekennzeichnet:
 *
 *   kind: 'rental'        → ECHTE Fotos des konkret vermieteten Fahrzeugs von
 *                           KVS Rents (z. B. '/assets/gallery/bmw-m4-f83/01.jpg').
 *                           → Sobald vorhanden, hier eintragen; dann heisst der
 *                             Button im Showroom automatisch "Echte Fotos ansehen".
 *   kind: 'illustration'  → KI-generierte Showroom-Grafik (aktueller Platzhalter).
 *                           Wird als "KI-generierte Darstellung" gekennzeichnet.
 *   kind: 'reference'     → frei lizenzierte Referenzfotos desselben Modells
 *                           (mit Urheber/Lizenz). Aktuell nicht verwendet.
 *
 *  Stand 26.11.2026: Für alle acht Fahrzeuge liegen noch KEINE Originalfotos vor.
 * ============================================================
 */
import { VEHICLES } from './vehicles';

export interface GalleryImage {
  kind: 'rental' | 'illustration' | 'reference';
  src: string;
  thumb: string;
  alt: string;
  caption: string;
  author?: string;
  license?: string;
  sourceUrl?: string;
  licenseVerified?: boolean;
}

/** Echte Fotos pro Fahrzeug-ID – hier ergänzen, sobald Aufnahmen vorliegen. */
const RENTAL_PHOTOS: Record<string, GalleryImage[]> = {
  // Beispiel:
  // 'bmw-m4-f83': [
  //   { kind: 'rental', src: '/assets/gallery/bmw-m4-f83/01.jpg', thumb: '/assets/gallery/bmw-m4-f83/01-thumb.jpg',
  //     alt: 'BMW M4 F83 von KVS Rents, Frontansicht', caption: 'Unser BMW M4 Cabrio' },
  // ],
};

/** Platzhalter: die KI-Showroom-Grafik, klar als solche gekennzeichnet. */
const illustrationFor = (id: string): GalleryImage[] => {
  const v = VEHICLES.find((x) => x.id === id);
  if (!v?.showroomImage) return [];
  return [
    {
      kind: 'illustration',
      src: v.showroomImage,
      thumb: v.showroomImage,
      alt: `${v.displayName} – KI-generierte Showroom-Darstellung`,
      caption: `${v.displayName} – KI-generierte Darstellung, keine Originalaufnahme`,
    },
  ];
};

export const getGallery = (vehicleId: string): GalleryImage[] => {
  const real = RENTAL_PHOTOS[vehicleId];
  return real && real.length ? real : illustrationFor(vehicleId);
};

export const hasRealPhotos = (vehicleId: string) => (RENTAL_PHOTOS[vehicleId]?.length ?? 0) > 0;
