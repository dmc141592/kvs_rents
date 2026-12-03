import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from './data/brand';
import { InstagramLink } from './components/Header';
import { VEHICLES } from './data/vehicles';
import { getGallery } from './data/gallery';
import { isRangeAvailable } from './services/availabilityService';
import type { BookingDraft } from './services/bookingService';
import { wheelController } from './lib/wheelController';
import { formatShort } from './lib/dates';
import { Header, type NavTarget } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BookingForm } from './components/BookingForm';
import { PhotoGallery } from './components/PhotoGallery';
import { preloadShowroomImages } from './components/VehicleImage';
import type { SearchMode } from './components/SearchTabs';
import type { SearchResult } from './components/DateSearch';
import type { PartialRange } from './components/AvailabilityCalendar';

export default function App() {
  const [mode, setMode] = useState<SearchMode>('date');
  const [search, setSearch] = useState<SearchResult | null>(null);
  const [selectedId, setSelectedId] = useState(VEHICLES[0].id);
  const [range, setRange] = useState<PartialRange>({ start: null, end: null });
  const [times, setTimes] = useState({ pickup: '10:00', ret: '10:00' });
  const [notice, setNotice] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingDraft | null>(null);
  const [activeNav, setActiveNav] = useState<NavTarget>('home');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const galleryButtonRef = useRef<HTMLButtonElement>(null);

  // Erstes Laden: Reifen + Rauch exakt 6 Sekunden (einziger zeitgesteuerter Trigger)
  useEffect(() => {
    wheelController.startIntro(6000);
    preloadShowroomImages(VEHICLES);
  }, []);

  const shown = search ? search.vehicles : VEHICLES;
  const selected = shown.find((v) => v.id === selectedId) ?? shown[0];
  // Galerie richtet sich immer nach dem aktuell gewählten Fahrzeug
  const gallery = useMemo(() => getGallery(selected.id), [selected.id]);

  const select = useCallback(
    (id: string) => {
      if (id === selectedId) return;
      setSelectedId(id);
      // Gewählter Zeitraum nur übernehmen, wenn er auch für das neue Fahrzeug frei ist
      setRange((r) => {
        if (r.start && r.end && !isRangeAvailable(id, { start: r.start, end: r.end })) {
          setNotice('Zeitraum ist für dieses Fahrzeug belegt – bitte neu wählen.');
          return { start: null, end: null };
        }
        if (r.start && !r.end && !isRangeAvailable(id, { start: r.start, end: r.start })) return { start: null, end: null };
        setNotice(null);
        return r;
      });
    },
    [selectedId],
  );

  const step = useCallback(
    (delta: number) => {
      const i = shown.findIndex((v) => v.id === selected.id);
      select(shown[(i + delta + shown.length) % shown.length].id);
    },
    [shown, selected.id, select],
  );

  const changeMode = (m: SearchMode) => {
    setMode(m);
    if (m === 'cars' && !search) setSelectedId((id) => id ?? VEHICLES[0].id);
  };

  const onSearchResult = (r: SearchResult) => {
    setSearch(r);
    setSelectedId(r.vehicles[0].id);
    setRange({ start: r.range.start, end: r.range.end });
    setTimes({ pickup: r.pickupTime, ret: r.returnTime });
    setNotice(null);
    setMode('cars');
  };

  const filterLabel = useMemo(
    () => (search ? `${formatShort(search.range.start)} – ${formatShort(search.range.end)}` : null),
    [search],
  );

  const navigate = (t: NavTarget) => {
    setActiveNav(t);
    if (t === 'home' || t === 'fleet') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (t === 'fleet') {
        setSearch(null);
        setMode('cars');
      }
      return;
    }
    document.getElementById(t)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Tastatur: Pfeiltasten im Showroom
  useEffect(() => {
    if (mode !== 'cars' || booking || galleryOpen) return;
    const on = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [mode, booking, galleryOpen, step]);

  return (
    <>
      <Header active={activeNav} onNavigate={navigate} />
      <main>
        <HeroSection
          mode={mode}
          onModeChange={changeMode}
          vehicles={shown}
          selected={selected}
          onSelect={select}
          onStep={step}
          range={range}
          onRangeChange={(r) => { setNotice(null); setRange(r); }}
          filterLabel={filterLabel}
          onClearFilter={() => setSearch(null)}
          notice={notice}
          onSearchResult={onSearchResult}
          onOpenGallery={() => setGalleryOpen(true)}
          galleryCount={gallery.length}
          galleryButtonRef={galleryButtonRef}
          onRent={() =>
            range.start && range.end &&
            setBooking({ vehicle: selected, start: range.start, end: range.end, pickupTime: times.pickup, returnTime: times.ret })
          }
        />

        <section className="info" id="about">
          <span className="label">About</span>
          <h2>Sportwagen&shy;vermietung.<br />Kurz oder lang.</h2>
          <p>
            {BRAND.name} vermietet ausgewählte Sport- und Performance-Fahrzeuge – vom BMW M4 Cabrio bis zum Porsche 911 GT3.
            Faire Preise, Kurzzeit- und Langzeitmiete, und wir sind von Montag bis Sonntag rund um die Uhr erreichbar.
          </p>
          <div className="info-stats">
            <div><b>{VEHICLES.length}</b><span>Fahrzeuge</span></div>
            <div><b>24 h</b><span>MO–SO erreichbar</span></div>
            <div><b>Kurz &amp; lang</b><span>Mietdauer</span></div>
          </div>
        </section>

        <section className="info" id="contact">
          <span className="label">Contact</span>
          <h2>Buche jetzt per DM.</h2>
          <div className="contact-row">
            {BRAND.instagramUrl && (
              <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer">
                <Instagram size={18} strokeWidth={1.4} /> @{BRAND.instagramHandle}
              </a>
            )}
            {BRAND.instagramUrl && (
              <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} strokeWidth={1.4} /> Nachricht auf Instagram
              </a>
            )}
            <span><Clock size={18} strokeWidth={1.4} /> MO–SO · 24h erreichbar</span>
            {/* Weitere Kontaktdaten erscheinen automatisch, sobald sie in src/data/brand.ts hinterlegt sind */}
            {BRAND.email && <a href={`mailto:${BRAND.email}`}><Mail size={18} strokeWidth={1.4} /> {BRAND.email}</a>}
            {BRAND.phone && <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}><Phone size={18} strokeWidth={1.4} /> {BRAND.phone}</a>}
            {BRAND.address && <span><MapPin size={18} strokeWidth={1.4} /> {BRAND.address}</span>}
          </div>
        </section>

        <footer className="footer">
          <span className="footer-brand">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.tagline}
            <InstagramLink className="footer-ig" />
          </span>
          <span>Prototyp · Fahrzeuggrafiken KI-generiert · technische Daten sind Referenzwerte · Verfügbarkeiten sind Demo-Daten</span>
        </footer>
      </main>

      <AnimatePresence>
        {galleryOpen && (
          <PhotoGallery
            key="gallery"
            vehicle={selected}
            images={gallery}
            onClose={() => setGalleryOpen(false)}
            returnFocusTo={galleryButtonRef}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {booking && <BookingForm key="booking" draft={booking} onClose={() => setBooking(null)} />}
      </AnimatePresence>
    </>
  );
}
