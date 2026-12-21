import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MenuCategory } from '../types';

type MenuFilter = 'all' | MenuCategory;

export const MenuManagementScreen: React.FC = () => {
  const { state, toggleDishAvailability, addDish } = useApp();
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [dishName, setDishName] = useState('');
  const [dishPrice, setDishPrice] = useState('310');
  const [dishCategory, setDishCategory] = useState<MenuCategory>('kitchen');

  const liveCount = useMemo(
    () => state.menu.filter((m) => m.available).length,
    [state.menu]
  );

  const visibleMenu = useMemo(
    () => (filter === 'all' ? state.menu : state.menu.filter((m) => m.category === filter)),
    [state.menu, filter]
  );

  const handleAddDish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = dishName.trim();
    const price = parseInt(dishPrice, 10) || 290;
    if (!trimmed) return;
    addDish(trimmed, price, dishCategory);
    setDishName('');
    setDishPrice('310');
    setShowAddForm(false);
    setFilter('all');
  };

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              Direct WhatsApp &amp; Dine-In Catalog
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Menu <em className="italic text-primary">Management</em>
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Publish live dish pricing, dietary tags, and 86&apos;d availability directly to the
              Jaipur Terrace demo storefront.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter menu">
              {[
                { id: 'all' as const, label: 'All Dishes' },
                { id: 'roastery' as const, label: 'Roastery' },
                { id: 'kitchen' as const, label: 'Plates & Bakery' },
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

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="min-h-[42px] px-5 py-1.5 rounded-full bg-tertiary text-on-tertiary font-semibold text-[14px] inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 whitespace-nowrap"
            >
              <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Add Dish</span>
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Live Menu Items
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              {liveCount} / {state.menu.length} Active
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Pure Veg &amp; Jain
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              100% Veg
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Direct Margin Saved
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              +28% vs Aggregator
            </span>
          </article>
        </div>

        {/* Inline Add Dish Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddDish}
            className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
          >
            <label className="flex flex-col gap-1.5 sm:col-span-5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                Dish Name
              </span>
              <input
                type="text"
                required
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                placeholder="e.g. Rose & Pistachio Croissant"
                className="min-h-[44px] px-4 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-3">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                Section
              </span>
              <select
                value={dishCategory}
                onChange={(e) => setDishCategory(e.target.value as MenuCategory)}
                className="min-h-[44px] px-3 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
              >
                <option value="kitchen">Plates &amp; Bakery</option>
                <option value="roastery">Roastery</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                Price (₹)
              </span>
              <input
                type="number"
                required
                min={50}
                value={dishPrice}
                onChange={(e) => setDishPrice(e.target.value)}
                className="min-h-[44px] px-3 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-mono text-[14px] tabular-nums"
              />
            </label>

            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] px-4 rounded-full bg-primary text-on-primary font-semibold text-[14px] cursor-pointer whitespace-nowrap"
            >
              Save to Menu
            </button>
          </form>
        )}
      </section>

      <section aria-label="Menu items">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleMenu.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                    {item.name}
                  </h2>
                  <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.tag}
                  </span>
                </div>
                <span
                  className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                    item.available
                      ? 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                      : 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container'
                  }`}
                >
                  {item.available ? 'Live' : 'Sold Out'}
                </span>
              </div>

              <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-[13px] font-medium text-on-surface dark:text-dark-on-surface tabular-nums">
                  ₹{item.price}
                </span>
                <button
                  type="button"
                  onClick={() => toggleDishAvailability(item.id)}
                  className="px-4 py-1.5 min-h-[40px] rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {item.available ? 'Mark Sold Out' : 'Set Available'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
