import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Coffee,
  ShieldCheck,
  ShoppingBag,
  BadgeCheck,
  Compass,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  LayoutDashboard,
  Lock,
  X,
  Send,
  Plus,
  Minus,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_COURTYARD_IMAGE, SPECIALTY_COFFEE_IMAGE } from '../data/seed';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import type { StorefrontTag } from '../types';

type MenuFilter = 'all' | StorefrontTag;

const FILTER_OPTIONS: { id: MenuFilter; label: string }[] = [
  { id: 'all', label: 'All Dishes' },
  { id: 'veg', label: 'Pure Veg' },
  { id: 'jain', label: 'Jain Friendly' },
  { id: 'coffee', label: 'Roastery Brews' },
];

export const RestaurantWebsiteScreen: React.FC = () => {
  const {
    navigate,
    state,
    addToCart,
    decrementCart,
    removeFromCart,
    placeWhatsAppOrder,
    addReservation,
  } = useApp();

  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [dispatchedOrder, setDispatchedOrder] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [coffeeImgFailed, setCoffeeImgFailed] = useState(false);

  // Reservation form
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resSlot, setResSlot] = useState('4 Guests · 6:00 pm Sunset Rooftop');
  const [resZone, setResZone] = useState('Sandstone Rooftop Terrace');
  const [resConfirmation, setResConfirmation] = useState<string | null>(null);

  const visibleMenu = useMemo(() => {
    const active = state.menu.filter((item) =>
      menuFilter === 'all' ? true : item.storefrontTags.includes(menuFilter)
    );
    return active;
  }, [state.menu, menuFilter]);

  const featuredTestimonials = useMemo(
    () => state.testimonials.filter((t) => t.featured),
    [state.testimonials]
  );

  const cartEntries = useMemo(() => {
    return Object.entries(state.cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = state.menu.find((m) => m.id === Number(id));
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: (typeof state.menu)[number]; qty: number } => entry !== null);
  }, [state.cart, state.menu]);

  const totalCartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const totalCartAmount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0),
    [cartEntries]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = resName.trim();
    const trimmedPhone = resPhone.trim();
    if (!trimmedName || !trimmedPhone) return;
    addReservation(trimmedName, trimmedPhone, resSlot, resZone);
    setResConfirmation(`${trimmedName} — ${resSlot} (${resZone}). Confirmation sent via WhatsApp.`);
  };

  const handleConfirmOrder = () => {
    if (cartEntries.length === 0) return;
    const orderNum = placeWhatsAppOrder();
    setDispatchedOrder(orderNum);
  };

  const renderHeadline = () => {
    const h = state.settings.headline;
    if (h.includes('directly')) {
      const [before, after] = h.split('directly');
      return (
        <>
          {before}
          <em className="italic text-primary">directly</em>
          {after}
        </>
      );
    }
    return h;
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface font-body">
      {/* Demo App Top Banner */}
      <div className="bg-primary-container dark:bg-dark-primary-container border-b border-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full bg-primary text-on-primary whitespace-nowrap shrink-0">
              Demo App
            </span>
            <span className="text-[14px] text-on-primary-container dark:text-dark-on-primary-container truncate">
              Interactive C-Scheme Café Storefront · Synced with Admin Portal
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('staff-schedule')}
            className="text-[14px] font-semibold text-on-primary-container dark:text-dark-on-primary-container hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open Operations Sidebar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-30 bg-surface dark:bg-dark-surface border-b border-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-on-surface dark:text-dark-on-surface text-left shrink-0 cursor-pointer"
          >
            <span className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-[24px] font-semibold leading-none text-on-surface dark:text-dark-on-surface whitespace-nowrap">
                Jaipur Terrace
              </span>
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap mt-0.5">
                C-Scheme · Sarojini Marg
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {[
              { id: 'menu', label: 'Menu' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'about', label: 'About' },
              { id: 'reserve', label: 'Reserve' },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeSwitcher compact />

            <button
              type="button"
              onClick={() => navigate('login')}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="hidden sm:inline">Staff 2FA</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDispatchedOrder(null);
                setCartOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-primary text-on-primary border border-primary font-semibold text-[14px] hover:bg-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>
                Order (<span className="tabular-nums">{totalCartCount}</span>)
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1160px] mx-auto px-4 lg:px-6 py-8 lg:py-10 flex flex-col gap-14">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container border border-outline-variant dark:border-dark-outline-variant text-[12px] font-label font-bold uppercase tracking-[0.08em]">
                <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>0% Commission · Direct UPI</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container border border-outline-variant dark:border-dark-outline-variant text-[12px] font-label font-bold uppercase tracking-[0.08em]">
                <span>Open · 7:30 am – 11:30 pm</span>
              </span>
            </div>

            <h1 className="font-headline text-[36px] leading-[42px] md:text-[56px] md:leading-[60px] tracking-[-0.5px] font-semibold text-on-surface dark:text-dark-on-surface text-balance">
              {renderHeadline()}
            </h1>

            <p className="text-[17px] leading-[28px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Single-origin Indian Arabica roasted three times a week, wood-fired Rajasthani plates,
              and shaded rooftop desks with high-speed Wi-Fi. Order via WhatsApp in 15 seconds with
              zero aggregator markups.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('menu')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary border border-primary font-semibold text-[14px] hover:bg-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Explore Live Menu
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('reserve')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Reserve Rooftop Table
              </button>
            </div>

            {/* Quick Trust Strip */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                  4.9 ★
                </span>
                <span className="font-label text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  1,420+ Google Reviews
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                  15s
                </span>
                <span className="font-label text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  WhatsApp Checkout
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                  ₹0
                </span>
                <span className="font-label text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Delivery App Fees
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-xl p-2.5">
              {heroImgFailed ? (
                <div className="w-full h-[380px] rounded-lg bg-gradient-to-br from-primary-container via-surface-container to-surface-container-high dark:from-dark-primary-container dark:via-dark-surface-container dark:to-dark-surface-container-high flex flex-col items-center justify-center gap-3 text-on-surface-variant dark:text-dark-on-surface-variant">
                  <Coffee className="w-10 h-10 text-primary" aria-hidden="true" />
                  <span className="font-headline text-[24px] text-on-surface dark:text-dark-on-surface">
                    Jaipur Terrace Courtyard
                  </span>
                </div>
              ) : (
                <img
                  src={HERO_COURTYARD_IMAGE}
                  alt="Sunlit Jaipur Terrace courtyard cafe with sandstone arches and specialty iced coffee"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-[380px] object-cover rounded-lg"
                />
              )}
              <div className="p-4 flex items-center justify-between gap-4">
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[16px] font-semibold text-on-surface dark:text-dark-on-surface truncate">
                    Sarojini Marg Courtyard, C-Scheme
                  </span>
                  <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                    Direct perk: Use code DIRECT15 for 15% off takeaway
                  </span>
                </div>
                <Compass className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* Direct Mobile-First HTML Menu */}
        <section
          id="menu"
          className="flex flex-col gap-6 pt-8 border-t border-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
                Readable HTML Menu · No PDF Downloads
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
                Freshly roasted brews &amp; <em className="italic text-primary">courtyard</em> plates
              </h2>
            </div>

            {/* Dietary & Category Filters */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter menu by dietary preference"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = menuFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMenuFilter(opt.id)}
                    aria-pressed={active}
                    className={`min-h-[42px] px-4 py-1.5 rounded-full border font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleMenu.map((item) => {
              const qty = state.cart[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                        {item.name}
                      </h3>
                      <span
                        className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                          item.available
                            ? 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                            : 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container'
                        }`}
                      >
                        {item.available ? item.badge : 'Sold Out'}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
                    <span className="font-title text-[16px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      disabled={!item.available}
                      onClick={() => addToCart(item.id)}
                      className={`inline-flex items-center justify-center min-h-[40px] px-4 py-1.5 rounded-full font-semibold text-[14px] transition-colors duration-150 whitespace-nowrap ${
                        item.available
                          ? 'bg-primary text-on-primary hover:bg-on-primary-container cursor-pointer'
                          : 'bg-surface-container dark:bg-dark-surface-container text-on-surface-variant dark:text-dark-on-surface-variant cursor-not-allowed opacity-70'
                      }`}
                    >
                      {!item.available
                        ? 'Unavailable'
                        : qty > 0
                          ? `Added (${qty})`
                          : 'Add to Order'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Guest Testimonials & Google Reviews */}
        <section
          id="reviews"
          className="flex flex-col gap-6 pt-8 border-t border-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
                Verified Guest Stories · 4.9 ★ Google Rating
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
                Loved by Jaipur regulars &amp; <em className="italic text-primary">roastery</em> guests
              </h2>
            </div>
            <span className="font-mono text-[13px] font-medium text-on-tertiary-container dark:text-dark-on-tertiary-container bg-tertiary-container dark:bg-dark-tertiary-container px-4 py-1.5 rounded-full border border-outline-variant dark:border-dark-outline-variant shrink-0 tabular-nums whitespace-nowrap">
              1,420+ Verified Google Reviews
            </span>
          </div>

          {featuredTestimonials.length === 0 ? (
            <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 text-center text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant">
              No testimonials are currently featured. Toggle stories on in the Testimonial Modules admin screen.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {featuredTestimonials.map((t) => (
                <article
                  key={t.id}
                  className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
                >
                  <p className="text-[15px] leading-[24px] text-on-surface dark:text-dark-on-surface">
                    “{t.quote}”
                  </p>
                  <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                    <span className="font-title text-[16px] font-semibold text-on-surface dark:text-dark-on-surface">
                      {t.author}
                    </span>
                    <span className="font-mono text-[13px] font-medium text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
                      {t.rating}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Rooftop Table Reservation & About/Contact Details */}
        <section
          id="reserve"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-outline-variant dark:border-dark-outline-variant items-start"
        >
          {/* Left: Reservation Form */}
          <div className="lg:col-span-7 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
                Instant Confirmation
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
                Reserve a rooftop or <em className="italic text-primary">work-desk</em> table
              </h2>
              <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                Winter mornings warm up by 10:00 am on the terrace; indoor AC desks include 100 Mbps
                Wi-Fi and power points at every booth.
              </p>
            </div>

            <form onSubmit={handleReservation} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Guest Name
                </span>
                <input
                  type="text"
                  required
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  placeholder="Ananya Rathore"
                  className="w-full min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 text-[15px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  WhatsApp Number
                </span>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={resPhone}
                  onChange={(e) => setResPhone(e.target.value)}
                  placeholder="+91 98290 44120"
                  className="w-full min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 text-[15px] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Party Size &amp; Time
                </span>
                <select
                  value={resSlot}
                  onChange={(e) => setResSlot(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
                >
                  <option value="2 Guests · 10:30 am Brunch">2 Guests · 10:30 am Brunch</option>
                  <option value="4 Guests · 6:00 pm Sunset Rooftop">
                    4 Guests · 6:00 pm Sunset Rooftop
                  </option>
                  <option value="1 Guest · 11:00 am AC Work Desk">
                    1 Guest · 11:00 am AC Work Desk
                  </option>
                  <option value="6 Guests · 8:30 pm Courtyard Dinner">
                    6 Guests · 8:30 pm Courtyard Dinner
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Seating Zone
                </span>
                <select
                  value={resZone}
                  onChange={(e) => setResZone(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
                >
                  <option value="Sandstone Rooftop Terrace">Sandstone Rooftop Terrace</option>
                  <option value="Indoor AC Work Desk (Power + Wi-Fi)">
                    Indoor AC Work Desk (Power + Wi-Fi)
                  </option>
                  <option value="Garden Courtyard">Garden Courtyard</option>
                </select>
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary border border-primary font-semibold text-[14px] hover:bg-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Confirm via WhatsApp</span>
                </button>
                <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                  No booking deposit required
                </span>
              </div>
            </form>

            {resConfirmation && (
              <div className="bg-tertiary-container dark:bg-dark-tertiary-container border border-outline-variant dark:border-dark-outline-variant rounded-md p-4 flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-on-tertiary-container dark:text-dark-on-tertiary-container shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-[16px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container">
                    Table request queued for WhatsApp confirmation
                  </span>
                  <p className="text-[14px] text-on-tertiary-container dark:text-dark-on-tertiary-container">
                    {resConfirmation}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: About Us & Contact Us Details */}
          <aside id="about" className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden">
              {coffeeImgFailed ? (
                <div className="w-full h-[220px] bg-gradient-to-br from-primary-container via-surface-container to-surface-container-high dark:from-dark-primary-container dark:via-dark-surface-container dark:to-dark-surface-container-high flex flex-col items-center justify-center gap-2 text-on-surface-variant dark:text-dark-on-surface-variant">
                  <Coffee className="w-8 h-8 text-primary" aria-hidden="true" />
                  <span className="font-headline text-[20px] text-on-surface dark:text-dark-on-surface">
                    Roastery &amp; Bakery
                  </span>
                </div>
              ) : (
                <img
                  src={SPECIALTY_COFFEE_IMAGE}
                  alt="Single-origin cortado in terracotta cup with almond croissant"
                  referrerPolicy="no-referrer"
                  onError={() => setCoffeeImgFailed(true)}
                  className="w-full h-[220px] object-cover"
                />
              )}

              <div className="p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
                    About Us &amp; Contact
                  </span>
                  <h3 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
                    Visit Jaipur Terrace
                  </h3>
                  <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                    {state.settings.story}
                  </p>
                  <p className="text-[13px] font-medium text-on-primary-container dark:text-dark-on-primary-container pt-1">
                    {state.settings.chefNote}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant dark:border-dark-outline-variant">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                      {state.settings.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {state.settings.phone} · {state.settings.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                      {state.settings.hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant dark:border-dark-outline-variant bg-surface-container-low dark:bg-dark-surface-container-low mt-8">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
              Jaipur Terrace
            </span>
            <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
              Demo App · Direct WhatsApp Ordering · Instant UPI · Paperless GST
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('staff-schedule')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-primary-container dark:text-dark-on-primary-container hover:underline cursor-pointer"
            >
              <LayoutDashboard className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Operations Portal</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('login')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:underline cursor-pointer"
            >
              <Lock className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Staff 2FA Login</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Direct WhatsApp Order Cart Modal */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your WhatsApp Cart"
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
        >
          <div className="bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant rounded-xl max-w-lg w-full p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-outline-variant dark:border-dark-outline-variant pb-4">
              <div className="flex flex-col">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-tertiary-container dark:text-dark-on-tertiary-container">
                  0% Commission Direct Order
                </span>
                <h3 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
                  Your WhatsApp Cart
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="w-11 h-11 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center text-on-surface dark:text-dark-on-surface cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1">
              {cartEntries.length === 0 ? (
                <p className="text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant py-4 text-center">
                  Your cart is empty. Add a dish from our live menu.
                </p>
              ) : (
                cartEntries.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-2.5 border-b border-outline-variant dark:border-dark-outline-variant"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-[15px] font-semibold text-on-surface dark:text-dark-on-surface truncate">
                        {item.name}
                      </span>
                      <span className="text-[13px] text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        ₹{item.price} each
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-full border border-outline-variant dark:border-dark-outline-variant bg-surface-container-low dark:bg-dark-surface-container-low">
                        <button
                          type="button"
                          onClick={() => decrementCart(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface dark:text-dark-on-surface cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-[13px] font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item.id)}
                          aria-label={`Add one more ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface dark:text-dark-on-surface cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-title text-[15px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums w-14 text-right">
                        ₹{item.price * qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="w-8 h-8 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:text-error inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-tertiary-container dark:bg-dark-tertiary-container border border-outline-variant dark:border-dark-outline-variant rounded-md p-4 flex items-center justify-between gap-4">
              <span className="text-[14px] text-on-tertiary-container dark:text-dark-on-tertiary-container">
                Total (Direct UPI · Paperless GST)
              </span>
              <span className="font-title text-[20px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
                ₹{totalCartAmount}
              </span>
            </div>

            <button
              type="button"
              disabled={cartEntries.length === 0}
              onClick={handleConfirmOrder}
              className="w-full min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-on-primary-container transition-colors duration-150"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send Order to Kitchen on WhatsApp</span>
            </button>

            {dispatchedOrder && (
              <p className="text-[14px] text-on-tertiary-container dark:text-dark-on-tertiary-container text-center">
                Order {dispatchedOrder} dispatched to Jaipur Terrace Kitchen KDS. Instant UPI link ready!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
