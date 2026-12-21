export type ThemeMode = 'light' | 'dark' | 'auto';

export type AppRoute =
  | 'website'
  | 'login'
  | 'staff-schedule'
  | 'inventory'
  | 'menu-management'
  | 'table-management'
  | 'testimonials'
  | 'google-reviews'
  | 'website-settings';

export type ShiftWindow = 'morning' | 'evening';

export interface StaffShift {
  id: number;
  name: string;
  role: string;
  station: string;
  shift: ShiftWindow;
  time: string;
  active: boolean;
}

export type InventoryCategory = 'roastery' | 'kitchen';

export interface InventoryItem {
  id: number;
  name: string;
  category: InventoryCategory;
  qty: number;
  unit: string;
  par: number;
  step: number;
}

export type MenuCategory = 'roastery' | 'kitchen';
export type StorefrontTag = 'veg' | 'jain' | 'coffee';

export interface MenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  tag: string;
  badge: string;
  desc: string;
  price: number;
  available: boolean;
  storefrontTags: StorefrontTag[];
}

export type TableZone = 'courtyard' | 'rooftop' | 'indoor';
export type TableStatus = 'available' | 'occupied' | 'reserved';

export interface FloorTable {
  id: number;
  code: string;
  zone: TableZone;
  seats: number;
  status: TableStatus;
  guest: string;
}

export interface Testimonial {
  id: number;
  author: string;
  meta: string;
  quote: string;
  rating: string;
  featured: boolean;
}

export interface GoogleReview {
  id: number;
  name: string;
  rating: string;
  date: string;
  text: string;
  reply: string;
}

export interface WebsiteSettings {
  headline: string;
  story: string;
  chefNote: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface Reservation {
  id: number;
  name: string;
  phone: string;
  slot: string;
  zone: string;
  createdAt: string;
}

export interface AuthSession {
  role: string;
  email: string;
  verifiedAt: string;
}

export interface PersistedAppState {
  shifts: StaffShift[];
  inventory: InventoryItem[];
  menu: MenuItem[];
  tables: FloorTable[];
  testimonials: Testimonial[];
  reviews: GoogleReview[];
  settings: WebsiteSettings;
  reservations: Reservation[];
  cart: Record<number, number>;
  directOrdersCount: number;
  authSession: AuthSession | null;
}
