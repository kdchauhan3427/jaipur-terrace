import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Coffee,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  MessageSquare,
  CheckCircle2,
  BadgeCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

const ROLES = ['Floor Staff', 'Kitchen KDS', 'Admin / Owner'] as const;

export const StaffAdminLoginScreen: React.FC = () => {
  const { navigate, state, completeLogin, signOut } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = useState<string>('Admin / Owner');
  const [email, setEmail] = useState('vikram.admin@jaipurterrace.in');
  const [password, setPassword] = useState('Jaipur@2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const [tfaMethod, setTfaMethod] = useState<'totp' | 'whatsapp'>('totp');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState(false);
  const [trustDevice, setTrustDevice] = useState(true);
  const [resendTimer, setResendTimer] = useState(28);
  const [resendSent, setResendSent] = useState(false);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step !== 2 || resendTimer <= 0) return undefined;
    const id = window.setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step, resendTimer]);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    setOtpError(false);
    setResendTimer(28);
    setResendSent(false);
    window.setTimeout(() => {
      otpRefs.current[0]?.focus();
    }, 30);
  };

  const handleOtpChange = (index: number, raw: string) => {
    const clean = raw.replace(/[^0-9]/g, '').slice(0, 1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    setOtpError(false);
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    setOtpError(false);
    const focusIdx = Math.min(pasted.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const fillDemoOtp = () => {
    setOtpDigits(['4', '8', '2', '9', '1', '0']);
    setOtpError(false);
  };

  const handleResend = () => {
    setResendSent(true);
    setResendTimer(30);
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpDigits.join('').length < 6) {
      setOtpError(true);
      return;
    }
    completeLogin({
      role: selectedRole,
      email,
      verifiedAt: new Date().toISOString(),
    });
    setStep(3);
  };

  const handleSignOut = () => {
    signOut();
    setOtpDigits(['', '', '', '', '', '']);
    setStep(1);
  };

  const bookedTablesCount =
    state.tables.filter((t) => t.status === 'reserved' || t.status === 'occupied').length +
    state.reservations.length;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface font-body">
      {/* Minimal Auth Top Bar */}
      <header className="border-b border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('website')}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Back to Demo Site</span>
          </button>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-tertiary-container dark:bg-dark-tertiary-container text-on-tertiary-container dark:text-dark-on-tertiary-container border border-outline-variant dark:border-dark-outline-variant text-[12px] font-label font-bold uppercase tracking-[0.08em] whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>2FA Enforced · TLS 1.3</span>
            </span>
          </div>
        </div>
      </header>

      {/* Centered Split Auth Container */}
      <main className="max-w-[1040px] w-full mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Brand & Operations Context */}
          <section className="lg:col-span-5 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
                  <Coffee className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-[26px] leading-none font-semibold text-on-surface dark:text-dark-on-surface">
                    Jaipur Terrace
                  </span>
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    Operations &amp; Admin Portal
                  </span>
                </div>
              </div>

              <h1 className="font-headline text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] font-semibold text-on-surface dark:text-dark-on-surface text-balance">
                Protected access for <em className="italic text-primary">kitchen, floor</em> &amp;
                payouts.
              </h1>
              <p className="text-[15px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                Sign in with your assigned staff ID and complete two-factor verification to manage
                live WhatsApp orders, table reservations, and daily UPI settlements.
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Active Outlet
                </span>
                <span className="font-title text-[15px] font-semibold text-on-surface dark:text-dark-on-surface">
                  C-Scheme, Jaipur
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                  Direct UPI Status
                </span>
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-on-tertiary-container dark:text-dark-on-tertiary-container bg-tertiary-container dark:bg-dark-tertiary-container px-2.5 py-1 rounded-full">
                  Settling Instant
                </span>
              </div>
            </div>
          </section>

          {/* Right: Multi-Step Staff / Admin 2FA Card */}
          <section className="lg:col-span-7 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6">
            {/* Progress Stepper */}
            <div className="flex items-center justify-between gap-2 border-b border-outline-variant dark:border-dark-outline-variant pb-4">
              {[
                { num: 1, label: 'Credentials' },
                { num: 2, label: '2FA Verify' },
                { num: 3, label: 'Access' },
              ].map((s, idx) => (
                <React.Fragment key={s.num}>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`w-7 h-7 rounded-full font-mono text-[13px] font-medium inline-flex items-center justify-center tabular-nums ${
                        s.num < step
                          ? 'bg-tertiary text-on-tertiary'
                          : s.num === step
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container dark:bg-dark-surface-container text-on-surface-variant dark:text-dark-on-surface-variant border border-outline-variant dark:border-dark-outline-variant'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`text-[14px] whitespace-nowrap ${
                        s.num <= step
                          ? 'text-on-surface dark:text-dark-on-surface font-semibold'
                          : 'text-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <span
                      className="h-[1px] flex-1 bg-outline-variant dark:bg-dark-outline-variant"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* STEP 1: Role + Credentials */}
            {step === 1 && (
              <form onSubmit={handleStep1Submit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                    Select Portal Role
                  </span>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                    role="radiogroup"
                    aria-label="Portal role"
                  >
                    {ROLES.map((role) => {
                      const active = selectedRole === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedRole(role)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3 py-2 rounded-full border font-semibold text-[14px] cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                            active
                              ? 'bg-primary text-on-primary border-primary'
                              : 'bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container'
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                    Staff Email or ID
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-5 h-5 text-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@jaipurterrace.in"
                      className="w-full min-h-[44px] pl-11 pr-4 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
                    />
                  </div>
                </label>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="login-password"
                      className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgot((prev) => !prev)}
                      className="text-[14px] font-semibold text-on-primary-container dark:text-dark-on-primary-container hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock
                      className="w-5 h-5 text-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="w-full min-h-[44px] pl-11 pr-12 py-2 rounded bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant text-[15px]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="w-10 h-10 absolute right-1 inline-flex items-center justify-center rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {showForgot && (
                    <p className="text-[14px] text-on-primary-container dark:text-dark-on-primary-container mt-1">
                      Contact your C-Scheme outlet owner or use your hardware recovery key to reset
                      credentials.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary border border-primary font-semibold text-[14px] inline-flex items-center justify-center gap-2 hover:bg-on-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <ShieldCheck className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Continue to 2FA Verification</span>
                </button>
              </form>
            )}

            {/* STEP 2: Two-Factor Authentication */}
            {step === 2 && (
              <form onSubmit={handleVerify2FA} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-primary-container dark:text-dark-on-primary-container">
                    Role: {selectedRole}
                  </span>
                  <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
                    Enter 6-digit verification code
                  </h2>
                  <p className="text-[15px] text-on-surface-variant dark:text-dark-on-surface-variant">
                    Open your Authenticator app or switch to WhatsApp OTP for{' '}
                    <span className="font-semibold text-on-surface dark:text-dark-on-surface">
                      {email}
                    </span>
                    .
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTfaMethod('totp')}
                    aria-pressed={tfaMethod === 'totp'}
                    className={`min-h-[44px] px-4 py-2 rounded-full border font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150 ${
                      tfaMethod === 'totp'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    <Smartphone className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>Authenticator App</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTfaMethod('whatsapp')}
                    aria-pressed={tfaMethod === 'whatsapp'}
                    className={`min-h-[44px] px-4 py-2 rounded-full border font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150 ${
                      tfaMethod === 'whatsapp'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border-outline-variant dark:border-dark-outline-variant hover:bg-surface-container dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>WhatsApp / SMS OTP</span>
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                      6-Digit Security Code
                    </span>
                    <button
                      type="button"
                      onClick={fillDemoOtp}
                      className="text-[14px] font-semibold text-on-primary-container dark:text-dark-on-primary-container hover:underline cursor-pointer"
                    >
                      Demo: Fill 482910
                    </button>
                  </div>

                  <div className="grid grid-cols-6 gap-2">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        aria-label={`Digit ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        className="min-h-[52px] text-center rounded bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant font-mono text-[22px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums"
                      />
                    ))}
                  </div>

                  {otpError && (
                    <p role="alert" className="text-[14px] text-error">
                      Please enter all 6 digits from your authenticator or click Demo Fill.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={trustDevice}
                      onChange={(e) => setTrustDevice(e.target.checked)}
                      className="w-4 h-4 rounded border-outline-variant accent-primary"
                    />
                    <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
                      Trust this POS device for 12 hours
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary cursor-pointer tabular-nums"
                  >
                    {resendSent
                      ? `New code sent (${resendTimer}s)`
                      : `Resend code (${resendTimer}s)`}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary border border-primary font-semibold text-[14px] inline-flex items-center justify-center gap-2 hover:bg-on-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    <CheckCircle2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>Verify &amp; Open Panel</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: Verified Session Preview */}
            {step === 3 && (
              <div className="flex flex-col gap-5">
                <div className="bg-tertiary-container dark:bg-dark-tertiary-container border border-outline-variant dark:border-dark-outline-variant rounded-md p-5 flex items-start gap-3">
                  <BadgeCheck
                    className="w-6 h-6 text-on-tertiary-container dark:text-dark-on-tertiary-container shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container">
                      2FA Verified · Session Active
                    </h2>
                    <p className="text-[15px] text-on-tertiary-container dark:text-dark-on-tertiary-container">
                      Signed in as {selectedRole} ({email}) · C-Scheme POS Terminal #02.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant rounded-md p-4 flex flex-col gap-1">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                      Live Direct Orders
                    </span>
                    <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                      {state.directOrdersCount}
                    </span>
                  </div>
                  <div className="bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant rounded-md p-4 flex flex-col gap-1">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                      Rooftop Bookings
                    </span>
                    <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface tabular-nums">
                      {bookedTablesCount} Tables
                    </span>
                  </div>
                  <div className="bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant rounded-md p-4 flex flex-col gap-1">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant">
                      Fees Saved Today
                    </span>
                    <span className="font-headline text-[26px] leading-[32px] font-semibold text-on-tertiary-container dark:text-dark-on-tertiary-container tabular-nums">
                      ₹{(6840 + (state.directOrdersCount - 14) * 180).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('staff-schedule')}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[14px] hover:bg-on-primary-container cursor-pointer whitespace-nowrap"
                    >
                      Open Staff Schedule
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('inventory')}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container cursor-pointer whitespace-nowrap"
                    >
                      Open Inventory
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant font-semibold text-[14px] hover:bg-surface-container dark:hover:bg-dark-surface-container cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-outline-variant dark:border-dark-outline-variant bg-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
            Jaipur Terrace Staff &amp; Admin Security · TOTP &amp; WhatsApp 2FA
          </span>
          <span className="font-mono text-[13px] font-medium text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            C-SCHEME-POS-02
          </span>
        </div>
      </footer>
    </div>
  );
};
