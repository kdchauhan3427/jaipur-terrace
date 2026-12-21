import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { InventoryCategory } from '../types';

type InventoryFilter = 'all' | 'low' | InventoryCategory;

export const InventoryTrackerScreen: React.FC = () => {
  const { state, restockItem } = useApp();
  const [filter, setFilter] = useState<InventoryFilter>('all');

  const lowCount = useMemo(
    () => state.inventory.filter((i) => i.qty < i.par).length,
    [state.inventory]
  );

  const visibleItems = useMemo(() => {
    return state.inventory.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'low') return item.qty < item.par;
      return item.category === filter;
    });
  }, [state.inventory, filter]);

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              C-Scheme Pantry &amp; Roastery
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Inventory &amp; <em className="italic text-primary">Stock</em> Tracker
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Monitor single-origin bean bags, syrups, and kitchen par levels in real time to
              prevent menu stockouts during peak weekend service.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter inventory"
          >
            {[
              { id: 'all' as const, label: `All Items (${state.inventory.length})` },
              { id: 'low' as const, label: `Low Stock (${lowCount})` },
              { id: 'roastery' as const, label: 'Roastery' },
              { id: 'kitchen' as const, label: 'Kitchen' },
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
              Tracked SKUs
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              {state.inventory.length} Core Items
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Low Stock Alerts
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-error tabular-nums">
              {lowCount} {lowCount === 1 ? 'Item' : 'Items'}
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Next Roastery Drop
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              Tomorrow · 6:30 am
            </span>
          </article>
        </div>
      </section>

      <section aria-label="Inventory items">
        {visibleItems.length === 0 ? (
          <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-8 text-center text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant">
            Every SKU is currently above its par level.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => {
              const isLow = item.qty < item.par;
              return (
                <article
                  key={item.id}
                  className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                        {item.name}
                      </h2>
                      <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant capitalize">
                        {item.category} · Par {item.par} {item.unit}
                      </span>
                    </div>
                    <span
                      className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                        isLow
                          ? 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container'
                          : 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                      }`}
                    >
                      {isLow ? 'Low Stock' : 'In Stock'}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] font-medium text-on-surface dark:text-dark-on-surface tabular-nums">
                      {item.qty} {item.unit} left
                    </span>
                    <button
                      type="button"
                      onClick={() => restockItem(item.id)}
                      className="px-4 py-1.5 min-h-[40px] rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
                    >
                      +{item.step} {item.unit} Restock
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
};
