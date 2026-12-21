import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { TableZone } from '../types';

type ZoneFilter = 'all' | TableZone;

export const TableManagementScreen: React.FC = () => {
  const { state, cycleTableStatus } = useApp();
  const [zone, setZone] = useState<ZoneFilter>('all');

  const openCount = useMemo(
    () => state.tables.filter((t) => t.status === 'available').length,
    [state.tables]
  );
  const busyCount = useMemo(
    () => state.tables.filter((t) => t.status === 'occupied').length,
    [state.tables]
  );
  const reservedCount = useMemo(
    () => state.tables.filter((t) => t.status === 'reserved').length + state.reservations.length,
    [state.tables, state.reservations]
  );

  const visibleTables = useMemo(
    () => (zone === 'all' ? state.tables : state.tables.filter((t) => t.zone === zone)),
    [state.tables, zone]
  );

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              Floor Plan &amp; Reservations
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Table <em className="italic text-primary">Management</em>
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Monitor courtyard, rooftop, and indoor AC seating capacity and seat walk-in or
              WhatsApp-reserved parties in one tap.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter tables by zone"
          >
            {[
              { id: 'all' as const, label: `All Zones (${state.tables.length})` },
              { id: 'courtyard' as const, label: 'Courtyard' },
              { id: 'rooftop' as const, label: 'Rooftop' },
              { id: 'indoor' as const, label: 'Indoor AC' },
            ].map((btn) => {
              const active = zone === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setZone(btn.id)}
                  aria-pressed={active}
                  className={`min-h-[42px] px-4 py-1.5 rounded-full border font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Available Now
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              {openCount} {openCount === 1 ? 'Table' : 'Tables'}
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Occupied
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              {busyCount} {busyCount === 1 ? 'Table' : 'Tables'}
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              WhatsApp Reserved
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {reservedCount} Upcoming
            </span>
          </article>
        </div>
      </section>

      <section aria-label="Floor tables" className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTables.map((t) => {
            const badgeCls =
              t.status === 'occupied'
                ? 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container'
                : t.status === 'reserved'
                  ? 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                  : 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container';
            const statusLabel =
              t.status === 'occupied'
                ? 'Occupied'
                : t.status === 'reserved'
                  ? 'Reserved'
                  : 'Available';
            const btnLabel =
              t.status === 'occupied'
                ? 'Clear Table'
                : t.status === 'reserved'
                  ? 'Check In'
                  : 'Seat Party';
            return (
              <article
                key={t.id}
                className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                      {t.code} · {t.seats} Seats
                    </h2>
                    <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant capitalize">
                      {t.zone} · {t.guest}
                    </span>
                  </div>
                  <span
                    className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${badgeCls}`}
                  >
                    {statusLabel}
                  </span>
                </div>

                <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-medium text-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                    {t.zone}
                  </span>
                  <button
                    type="button"
                    onClick={() => cycleTableStatus(t.id)}
                    className="px-4 py-1.5 min-h-[40px] rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {btnLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {state.reservations.length > 0 && (
          <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-3">
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface dark:text-dark-on-surface">
              Recent Storefront WhatsApp Requests
            </h2>
            <div className="flex flex-col divide-y divide-outline-variant dark:divide-dark-outline-variant">
              {state.reservations.map((r) => (
                <div
                  key={r.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 text-[14px]"
                >
                  <span className="font-semibold text-on-surface dark:text-dark-on-surface">
                    {r.name} · <span className="tabular-nums">{r.phone}</span>
                  </span>
                  <span className="text-on-surface-variant dark:text-dark-on-surface-variant">
                    {r.slot} · {r.zone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
};
