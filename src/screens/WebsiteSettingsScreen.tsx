import React, { useState } from 'react';
import { CheckCircle2, Info, Contact } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { WebsiteSettings } from '../types';

export const WebsiteSettingsScreen: React.FC = () => {
  const { state, updateSettings, navigate } = useApp();
  const [form, setForm] = useState<WebsiteSettings>(state.settings);
  const [saved, setSaved] = useState(false);

  const handleChange = <K extends keyof WebsiteSettings>(key: K, value: WebsiteSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
  };

  return (
    <>
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
            Demo App Content &amp; Contact
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface">
            Website <em className="italic text-primary">Settings</em>
          </h1>
          <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-[60ch]">
            Manage your public About Us story, Contact Us details, and default Light / Dark / Auto
            theme for the Jaipur Terrace demo site.
          </p>
        </div>

        {saved && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container border border-outline-variant dark:border-dark-outline-variant text-[12px] font-label font-bold uppercase tracking-[0.08em] shrink-0 whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Settings Saved to Demo</span>
          </span>
        )}
      </section>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* About Us Section */}
        <section className="lg:col-span-6 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-outline-variant dark:border-dark-outline-variant pb-4">
            <Info className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
              About Us Details
            </h2>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Brand Headline
            </span>
            <input
              type="text"
              value={form.headline}
              onChange={(e) => handleChange('headline', e.target.value)}
              className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Our Story (About Us)
            </span>
            <textarea
              rows={4}
              value={form.story}
              onChange={(e) => handleChange('story', e.target.value)}
              className="px-4 py-2.5 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px] leading-[24px]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Founder / Chef Note
            </span>
            <input
              type="text"
              value={form.chefNote}
              onChange={(e) => handleChange('chefNote', e.target.value)}
              className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
            />
          </label>
        </section>

        {/* Contact Us Section */}
        <section className="lg:col-span-6 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-outline-variant dark:border-dark-outline-variant pb-4">
            <Contact className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
              Contact Us Details
            </h2>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Outlet Address
            </span>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                WhatsApp &amp; Phone
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-mono text-[13px] tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                Support Email
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
              Opening Hours
            </span>
            <input
              type="text"
              value={form.hours}
              onChange={(e) => handleChange('hours', e.target.value)}
              className="min-h-[44px] px-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
            />
          </label>

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 mt-auto">
            <button
              type="button"
              onClick={() => navigate('website')}
              className="min-h-[44px] px-5 py-2 rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container cursor-pointer whitespace-nowrap"
            >
              Preview Demo Site
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2 rounded-full bg-primary text-on-primary font-semibold text-[14px] hover:bg-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              Save Settings
            </button>
          </div>
        </section>
      </form>
    </>
  );
};
