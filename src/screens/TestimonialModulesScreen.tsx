import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

type TestimonialFilter = 'all' | 'featured' | 'draft';

export const TestimonialModulesScreen: React.FC = () => {
  const { state, toggleTestimonialFeatured } = useApp();
  const [filter, setFilter] = useState<TestimonialFilter>('all');

  const publishedCount = useMemo(
    () => state.testimonials.filter((t) => t.featured).length,
    [state.testimonials]
  );

  const visibleTestimonials = useMemo(() => {
    return state.testimonials.filter((t) => {
      if (filter === 'all') return true;
      return filter === 'featured' ? t.featured : !t.featured;
    });
  }, [state.testimonials, filter]);

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              Social Proof &amp; Story Cards
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Testimonial <em className="italic text-primary">Modules</em>
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Curate verified guest quotes and Instagram reel stories featured on the Jaipur Terrace
              demo website.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter testimonials"
          >
            {[
              { id: 'all' as const, label: `All (${state.testimonials.length})` },
              { id: 'featured' as const, label: 'Featured' },
              { id: 'draft' as const, label: 'Draft' },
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Featured on Demo Site
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              {publishedCount} Published
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Average Guest Score
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              4.9 / 5.0
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Reel-to-Order Lift
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              +34% Direct
            </span>
          </article>
        </div>
      </section>

      <section aria-label="Guest testimonials">
        {visibleTestimonials.length === 0 ? (
          <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-8 text-center text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant">
            No testimonials match this filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTestimonials.map((t) => (
              <article
                key={t.id}
                className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col min-w-0">
                      <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                        {t.author}
                      </h2>
                      <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.meta}
                      </span>
                    </div>
                    <span
                      className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                        t.featured
                          ? 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                          : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                      }`}
                    >
                      {t.featured ? 'Featured' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-[15px] leading-[24px] text-on-surface dark:text-dark-on-surface">
                    “{t.quote}”
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-medium text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {t.rating} Verified
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleTestimonialFeatured(t.id)}
                    className="px-4 py-1.5 min-h-[40px] rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {t.featured ? 'Hide from Site' : 'Feature on Site'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
};
