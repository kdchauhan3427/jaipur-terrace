# Jaipur Terrace — C-Scheme Courtyard Café & Operations Portal

An interactive **demo web application** showcasing a C-Scheme, Jaipur courtyard café storefront synced in real time with a full back-office operations portal. Built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4** — all state persists locally in the browser via `localStorage`.

![Jaipur Terrace Storefront — Light Mode](docs/screenshots/storefront-light.png)

---

## Features

### Public Café Storefront (`RestaurantWebsiteScreen`)
- **Live HTML Menu** with dietary/category filters (`All Dishes`, `Pure Veg`, `Jain Friendly`, `Roastery Brews`) synced directly with Menu Management
- **WhatsApp Direct Order Cart** — add, decrement, remove items, and dispatch a simulated WhatsApp order (`#JT-xxxx`) with zero aggregator fees
- **Table Reservation Form** — book courtyard, rooftop, or indoor slots with instant confirmation feedback
- **Featured Guest Testimonials** & **About / Contact** details dynamically driven by the admin portal
- **Light / Dark / Auto Theme Switcher** persisted across reloads

### Staff & Admin 2FA Login (`StaffAdminLoginScreen`)
- 3-step interactive security flow: **Credentials → 2FA Verify → Access**
- Role selector (`Floor Staff`, `Kitchen KDS`, `Admin / Owner`)
- Choice of **Authenticator App (TOTP)** or **WhatsApp OTP** with 6-digit input, paste support, resend timer, and one-click demo OTP fill

> **Demo Credentials**
> - **Email:** `vikram.admin@jaipurterrace.in`
> - **Password:** `Jaipur@2026!`
> - **Demo 2FA OTP:** `482910` (or click the fill button on Step 2)

### Operations Portal (`OperationsLayout`)
Collapsible responsive sidebar housing 7 connected modules:
1. **Staff Schedule** — filter morning/evening shifts and toggle active/on-duty status
2. **Inventory** — track roastery & kitchen stock against par levels with one-click restocking
3. **Menu Management** — toggle dish availability or add new roastery/kitchen items (updates storefront immediately)
4. **Table Management** — cycle floor tables across `courtyard`, `rooftop`, and `indoor` zones (`available` → `occupied` → `reserved`)
5. **Testimonials** — toggle which guest quotes are featured on the public storefront
6. **Google Reviews** — view customer ratings and post/edit replies
7. **Website Settings** — edit headline, brand story, chef note, address, phone, email, and hours (synced live to storefront)

---

## Screenshots

### Storefront — Dark Mode
![Jaipur Terrace Storefront — Dark Mode](docs/screenshots/storefront-dark.png)

### Staff & Admin Login (2FA)
![Staff and Admin 2FA Login](docs/screenshots/staff-login-2fa.png)

### Operations Portal Modules

| Staff Schedule & Shifts | Inventory & Stock Tracker |
| --- | --- |
| ![Staff Schedule](docs/screenshots/staff-schedule.png) | ![Inventory Tracker](docs/screenshots/inventory-tracker.png) |

| Menu Management | Table Management |
| --- | --- |
| ![Menu Management](docs/screenshots/menu-management.png) | ![Table Management](docs/screenshots/table-management.png) |

| Testimonial Modules | Google Reviews |
| --- | --- |
| ![Testimonials](docs/screenshots/testimonials.png) | ![Google Reviews](docs/screenshots/google-reviews.png) |

| Website Settings |
| --- |
| ![Website Settings](docs/screenshots/website-settings.png) |

---

## Tech Stack

- **UI Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`, `esbuild` `^0.28.0`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, `autoprefixer`)
- **Icons:** `lucide-react`
- **Typography:** Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono (Google Fonts)
- **Persistence:** Browser `localStorage`
  - `jaipur_terrace_state_v1` — shifts, inventory, menu, tables, testimonials, reviews, settings, reservations, cart, order counter, auth session
  - `jaipur_theme` — `light` | `dark` | `auto`
  - `jaipur_sidebar_collapsed` — sidebar collapse preference

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended; verified on v22.14.0)
- **npm**

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server on port `3000` (`--host=0.0.0.0`) |
| `npm run build` | Builds production bundle into `dist/` and copies unbundled `src/assets` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist` and `server.js` |



## Resetting Demo Data

Because all changes are stored in `localStorage`, you can reset the app back to the initial seed state anytime by opening DevTools Console and running:

```js
localStorage.removeItem('jaipur_terrace_state_v1');
location.reload();
```

---

## License

See [LICENSE](LICENSE) for details.
