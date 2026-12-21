import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { ShiftWindow } from '../types';

type ShiftFilter = 'all' | ShiftWindow;

export const StaffScheduleScreen: React.FC = () => {
  const { state, toggleShiftStatus } = useApp();
  const [filter, setFilter] = useState<ShiftFilter>('all');

  const onDutyCount = useMemo(
    () => state.shifts.filter((s) => s.active).length,
    [state.shifts]
  );

  const visibleShifts = useMemo(
    () => (filter === 'all' ? state.shifts : state.shifts.filter((s) => s.shift === filter)),
    [state.shifts, filter]
  );

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              C-Scheme Outlet · Live Roster
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Staff Schedule &amp; <em className="italic text-primary">Shifts</em>
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Track active 2FA-verified floor captains, roastery baristas, and kitchen KDS leads
              across morning and evening service windows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter shifts">
            {[
              { id: 'all' as const, label: `All Shifts (${state.shifts.length})` },
              { id: 'morning' as const, label: 'Morning · 7 am–3 pm' },
              { id: 'evening' as const, label: 'Evening · 3 pm–11:30 pm' },
            ].map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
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

        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              On Duty Now
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              {onDutyCount} / {state.shifts.length} Staff
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              2FA Verified Terminals
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              {onDutyCount} Active
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Evening Handover
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              3:00 pm IST
            </span>
          </article>
        </div>
      </section>

      <section aria-label="Shift roster">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleShifts.map((s) => (
            <article
              key={s.id}
              className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                    {s.name}
                  </h2>
                  <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                    {s.role} · {s.station}
                  </span>
                </div>
                <span
                  className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                    s.active
                      ? 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                      : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                  }`}
                >
                  {s.active ? 'On Duty · 2FA' : 'Next Shift'}
                </span>
              </div>

              <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-[13px] font-medium text-on-surface dark:text-dark-on-surface tabular-nums">
                  {s.time}
                </span>
                <button
                  type="button"
                  onClick={() => toggleShiftStatus(s.id)}
                  className="px-4 py-1.5 min-h-[40px] rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {s.active ? 'End Shift' : 'Check In (2FA)'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
