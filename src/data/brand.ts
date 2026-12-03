/**
 * ============================================================
 *  KVS RENTS – UNTERNEHMENSDATEN (zentral)
 * ============================================================
 *  Quelle: Instagram-Profil @kvs.rents (Screenshot des Kunden, 26.11.2026).
 *  Nur Angaben, die dort eindeutig stehen. Adresse, Telefon und E-Mail
 *  sind noch nicht bekannt → bewusst leer gelassen (werden dann nicht angezeigt).
 * ============================================================
 */
export interface BrandInfo {
  name: string;
  tagline: string;
  instagramHandle: string;
  instagramUrl: string;
  highlights: readonly string[];
  email: string;
  phone: string;
  address: string;
}

export const BRAND: BrandInfo = {
  name: 'KVS Rents',
  tagline: 'Autovermietung',
  /** Instagram-Handle laut Profil-Screenshot */
  instagramHandle: 'kvs.rents',
  /** Offizieller Profil-Link (aus dem Handle abgeleitet). Leer lassen = Icon ohne Link. */
  instagramUrl: 'https://www.instagram.com/kvs.rents/',
  /** Leistungsversprechen laut Instagram-Bio */
  highlights: ['Sportwagenvermietung', 'Faire Preise', 'MO–SO | 24h erreichbar', 'Kurzzeit & Langzeit Miete', 'Buche jetzt per DM'],
  /** Noch offen – vom Kunden zu liefern */
  email: '',
  phone: '',
  address: '',
};
