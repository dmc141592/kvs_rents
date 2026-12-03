/**
 * ============================================================
 *  BUCHUNGS-SERVICE (DEMO)
 * ============================================================
 *  Löst KEINE echte Zahlung und KEINE rechtsverbindliche Buchung aus.
 *  Später ersetzen durch: POST /api/bookings → Datenbank / E-Mail an
 *  KVS Rents, ggf. anschliessend Zahlungs-Session.
 *
 *  Preise: Solange in vehicles.ts kein `pricePerDay` gesetzt ist, zeigt die
 *  Website "Preis auf Anfrage" und rechnet keinen Totalbetrag.
 * ============================================================
 */
import type { Vehicle } from '../data/vehicles';
import { rentalDays } from '../lib/dates';

/** Aufpreis Zusatzfahrer pro Tag in CHF – null = auf Anfrage (noch nicht festgelegt). */
export const EXTRA_DRIVER_PER_DAY: number | null = null;

export interface BookingDraft {
  vehicle: Vehicle;
  start: Date;
  end: Date;
  pickupTime: string;
  returnTime: string;
}

export interface CustomerData {
  firstName: string;
  lastName: string;
  birthDate: string;
  email: string;
  phone: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  licenseNumber?: string;
  licenseIssued?: string;
  extraDriver?: { name: string; birthDate: string } | null;
  remarks?: string;
}

export interface PriceInfo {
  days: number;
  /** null = Preis auf Anfrage */
  base: number | null;
  extras: number | null;
  total: number | null;
}

export function calculatePrice(draft: BookingDraft, extraDriver: boolean): PriceInfo {
  const days = rentalDays(draft.start, draft.end);
  const perDay = draft.vehicle.pricePerDay;
  if (perDay == null) return { days, base: null, extras: null, total: null };
  const base = days * perDay;
  const extras = extraDriver ? (EXTRA_DRIVER_PER_DAY == null ? null : days * EXTRA_DRIVER_PER_DAY) : 0;
  return { days, base, extras, total: extras == null ? null : base + extras };
}

export async function submitDemoBooking(
  _draft: BookingDraft,
  _customer: CustomerData,
): Promise<{ reference: string }> {
  await new Promise((r) => setTimeout(r, 1100));
  const reference = 'KVS-DEMO-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  return { reference };
}
