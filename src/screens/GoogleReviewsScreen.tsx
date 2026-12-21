import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

type ReviewFilter = 'all' | 'pending' | 'replied';

export const GoogleReviewsScreen: React.FC = () => {
  const { state, postReviewReply } = useApp();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [draftReplies, setDraftReplies] = useState<Record<number, string>>({});

  const pendingCount = useMemo(
    () => state.reviews.filter((r) => !r.reply).length,
    [state.reviews]
  );

  const visibleReviews = useMemo(() => {
    return state.reviews.filter((r) => {
      if (filter === 'all') return true;
      return filter === 'pending' ? !r.reply : Boolean(r.reply);
    });
  }, [state.reviews, filter]);

  const handleSubmit = (e: React.FormEvent, id: number) => {
    e.preventDefault();
    const val = (draftReplies[id] || '').trim();
    if (!val) return;
    postReviewReply(id, val);
    setDraftReplies((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
              Google Business Profile · C-Scheme
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
              Google Review <em className="italic text-primary">Management</em>
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
              Respond to recent Google Maps reviews and track C-Scheme local search reputation
              directly from the operations desk.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter Google reviews"
          >
            {[
              { id: 'all' as const, label: `All Reviews (${state.reviews.length})` },
              { id: 'pending' as const, label: 'Needs Reply' },
              { id: 'replied' as const, label: 'Replied' },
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
              Google Rating
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
              4.9 ★ (1,420)
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Needs Reply
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {pendingCount} {pendingCount === 1 ? 'Review' : 'Reviews'}
            </span>
          </article>
          <article className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Response SLA
            </span>
            <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
              Under 4 hrs
            </span>
          </article>
        </div>
      </section>

      <section aria-label="Google reviews list">
        {visibleReviews.length === 0 ? (
          <div className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-8 text-center text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant">
            All reviews in this filter have been addressed.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleReviews.map((r) => {
              const isReplied = Boolean(r.reply);
              return (
                <article
                  key={r.id}
                  className="bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-col min-w-0">
                        <h2 className="font-title text-[20px] leading-[26px] font-semibold text-on-surface dark:text-dark-on-surface">
                          {r.name}
                        </h2>
                        <span className="font-mono text-[13px] font-medium text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          {r.rating} · {r.date}
                        </span>
                      </div>
                      <span
                        className={`font-label text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${
                          isReplied
                            ? 'bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container'
                            : 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                        }`}
                      >
                        {isReplied ? 'Replied' : 'Needs Reply'}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[24px] text-on-surface dark:text-dark-on-surface">
                      {r.text}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant dark:border-dark-outline-variant">
                    {isReplied ? (
                      <div className="p-4 rounded bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant text-[14px] leading-[22px] text-on-surface-variant dark:text-dark-on-surface-variant">
                        <strong className="text-on-surface dark:text-dark-on-surface">
                          Owner Reply:{' '}
                        </strong>
                        {r.reply}
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => handleSubmit(e, r.id)}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          required
                          value={draftReplies[r.id] || ''}
                          onChange={(e) =>
                            setDraftReplies((prev) => ({ ...prev, [r.id]: e.target.value }))
                          }
                          placeholder="Write thank-you reply..."
                          className="flex-1 min-w-0 min-h-[40px] px-3.5 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[14px]"
                        />
                        <button
                          type="submit"
                          className="min-h-[40px] px-4 rounded-full bg-primary text-on-primary font-semibold text-[14px] cursor-pointer shrink-0 hover:bg-on-primary-container transition-colors duration-150"
                        >
                          Post
                        </button>
                      </form>
                    )}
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
