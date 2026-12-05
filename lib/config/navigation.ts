import {
  PRODUCT_CATEGORIES,
  ProductCategory,
  CATEGORY_FALLBACK_IMAGES,
} from "@/lib/config/products";

export type MegaMenuKey = "categories" | "items";

export interface NavLink {
  name: string;
  href: string;
  hasMegaMenu: boolean;
  menuKey?: MegaMenuKey;
  exact?: boolean;
}

// ==========================================
// EDITORIAL MEGA MENU CONFIGURATION (SSOT)
// ==========================================

export type NavBadgeVariant = "emerald" | "amber" | "slate" | "rose";
export type MerchBadgeVariant = "emerald" | "amber" | "dark";

/**
 * Single Source of Truth for navigation link badge styling tokens.
 * Shared across desktop MegaMenuColumn and MobileNavOverlay for 100% visual parity.
 */
export const NAV_BADGE_STYLES: Record<NavBadgeVariant, string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
  amber: "bg-amber-50 text-amber-700 border-amber-200/60",
  rose: "bg-rose-50 text-rose-700 border-rose-200/60",
  slate: "bg-slate-100 text-slate-700 border-slate-200/60",
};

/**
 * Single Source of Truth for visual merchandising card overlay badge tokens.
 */
export const MERCH_BADGE_STYLES: Record<MerchBadgeVariant, string> = {
  emerald: "bg-emerald-600 text-white",
  amber: "bg-amber-500 text-white",
  dark: "bg-slate-900/90 text-white",
};

export interface MegaMenuLinkItem {
  id: string;
  name: string;
  href: string;
  badge?: string | null;
  badgeVariant?: NavBadgeVariant;
  isMuted?: boolean;
}

export interface MegaMenuColumnConfig {
  kicker: string;
  countLabel?: string;
  items: MegaMenuLinkItem[];
  footerLink?: {
    label: string;
    href: string;
  };
}

export interface MegaMenuMerchandiseItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  badge: string;
  badgeVariant?: MerchBadgeVariant;
  href: string;
}

export interface MegaMenuActionPill {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  icon?: "arrow" | "sparkles" | "grid";
}

export interface MegaMenuConfig {
  columns: MegaMenuColumnConfig[];
  merchandise: MegaMenuMerchandiseItem[];
  actions: MegaMenuActionPill[];
}

export interface FeaturedCollection extends MegaMenuLinkItem {
  description: string;
}

/**
 * Primary navigation links for OdysseyCart header.
 * Centralized Single Source of Truth (SSOT).
 */
export const NAV_LINKS: NavLink[] = [
  { name: "Home", href: "/", hasMegaMenu: false, exact: true },
  {
    name: "Categories",
    href: "/categories",
    hasMegaMenu: true,
    menuKey: "categories",
  },
  {
    name: "Items",
    href: "/items",
    hasMegaMenu: true,
    menuKey: "items",
  },
  { name: "About", href: "/about", hasMegaMenu: false },
  { name: "Contact", href: "/contact", hasMegaMenu: false },
];

/**
 * Featured shopping collections.
 * Consumed by MobileNavOverlay drawer and directly reused in ITEMS_MEGA_MENU_CONFIG.
 */
export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    id: "new-arrivals",
    name: "New Arrivals",
    description: "Latest additions across all departments",
    href: "/items?sort=newest",
    badge: "New",
    badgeVariant: "emerald",
  },
  {
    id: "best-sellers",
    name: "Best Sellers",
    description: "Top-selling items by order volume",
    href: "/items?sort=popular",
    badge: "Popular",
    badgeVariant: "amber",
  },
  {
    id: "top-rated",
    name: "Top Rated",
    description: "Highest customer ratings from verified reviews",
    href: "/items?sort=top-rated",
    badge: "Top",
    badgeVariant: "emerald",
  },
  {
    id: "featured-picks",
    name: "Featured",
    description: "Highlighted items across furniture, audio, and tech",
    href: "/items",
  },
  {
    id: "in-stock",
    name: "In Stock Only",
    description: "Ready to ship within 1–2 business days",
    href: "/items",
  },
];

/**
 * Quick price and deal filters.
 * Reused directly as MegaMenuLinkItem[] in ITEMS_MEGA_MENU_CONFIG.
 */
export const QUICK_SHOP_FILTERS: MegaMenuLinkItem[] = [
  {
    id: "filter-sale",
    name: "On Sale",
    href: "/items",
    badge: "Sale",
    badgeVariant: "rose",
  },
  {
    id: "filter-under-50",
    name: "Under $50",
    href: "/items?maxPrice=50",
  },
  {
    id: "filter-under-100",
    name: "Under $100",
    href: "/items?maxPrice=100",
  },
  {
    id: "filter-luxury-tier",
    name: "$200 and Above",
    href: "/items?minPrice=200",
  },
];

// Helper dictionary & transformation mapper to derive department links from PRODUCT_CATEGORIES SSOT
const CATEGORY_MAP = Object.fromEntries(
  PRODUCT_CATEGORIES.map((cat) => [cat.id, cat])
) as Record<string, ProductCategory>;

const toDepartmentLink = (catId: string): MegaMenuLinkItem => {
  const cat = CATEGORY_MAP[catId];
  return {
    id: `cat-${cat.id}`,
    name: cat.label || cat.name,
    href: cat.href,
  };
};

/**
 * Mega Menu Configuration for "Categories".
 * 3-column link stack + 2-card product showcase.
 * Departments and photography are derived from SSOT.
 */
export const CATEGORIES_MEGA_MENU_CONFIG: MegaMenuConfig = {
  columns: [
    {
      kicker: "Browse By",
      items: [
        { id: "cat-all", name: "Shop All Products", href: "/items" },
        { id: "cat-bestsellers", name: "Best Sellers", href: "/items?sort=popular", badge: "Popular", badgeVariant: "amber" },
        { id: "cat-toprated", name: "Top Rated", href: "/items?sort=top-rated", badge: "Top", badgeVariant: "emerald" },
        { id: "cat-new", name: "New Arrivals", href: "/items?sort=newest", badge: "New", badgeVariant: "slate" },
        { id: "cat-deals", name: "On Sale", href: "/items", badge: "Sale", badgeVariant: "rose" },
      ],
    },
    {
      kicker: "Home & Workspace",
      items: ["furniture", "tech", "living"].map(toDepartmentLink),
    },
    {
      kicker: "Audio, Carry & Footwear",
      items: ["audio", "carry", "footwear"].map(toDepartmentLink),
      footerLink: {
        label: "All 6 Departments →",
        href: "/categories",
      },
    },
  ],
  merchandise: [
    {
      id: "merch-aero-desk",
      title: "Aero Walnut Desk",
      subtitle: "Solid walnut desktop with steel cable-routing frame",
      category: "Furniture",
      price: 649,
      compareAtPrice: 749,
      image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
      badge: "BESTSELLER",
      badgeVariant: "dark",
      href: "/items?category=Furniture&sort=popular",
    },
    {
      id: "merch-apex-headphones",
      title: "Apex Studio ANC Headphones",
      subtitle: "Active noise cancellation with memory-foam ear pads",
      category: "Audio",
      price: 299,
      image: CATEGORY_FALLBACK_IMAGES.audio,
      badge: "TOP RATED",
      badgeVariant: "emerald",
      href: "/items?category=Audio&sort=top-rated",
    },
  ],
  actions: [
    {
      label: "View All Products",
      href: "/items",
      variant: "primary",
      icon: "arrow",
    },
    {
      label: "All Departments",
      href: "/categories",
      variant: "secondary",
      icon: "grid",
    },
  ],
};

/**
 * Mega Menu Configuration for "Items".
 * Reuses FEATURED_COLLECTIONS, QUICK_SHOP_FILTERS, and PRODUCT_CATEGORIES.
 */
export const ITEMS_MEGA_MENU_CONFIG: MegaMenuConfig = {
  columns: [
    {
      kicker: "Collections",
      items: FEATURED_COLLECTIONS,
    },
    {
      kicker: "Price Tiers",
      items: QUICK_SHOP_FILTERS,
    },
    {
      kicker: "Departments",
      items: ["furniture", "audio", "carry"].map(toDepartmentLink),
      footerLink: {
        label: "Browse All Products →",
        href: "/items",
      },
    },
  ],
  merchandise: [
    {
      id: "merch-walnut-tray",
      title: "Solid Walnut Charging Tray",
      subtitle: "Dual Qi wireless charger milled from solid walnut",
      category: "Tech",
      price: 89,
      compareAtPrice: 110,
      image: CATEGORY_FALLBACK_IMAGES.tech,
      badge: "FEATURED",
      badgeVariant: "dark",
      href: "/items?category=Tech",
    },
    {
      id: "merch-alloy-lamp",
      title: "Matte Alloy Desk Lamp",
      subtitle: "Dimmable 3000K warm LED aluminum task lamp",
      category: "Living",
      price: 149,
      image: CATEGORY_FALLBACK_IMAGES.living,
      badge: "POPULAR",
      badgeVariant: "amber",
      href: "/items?category=Living&sort=popular",
    },
  ],
  actions: [
    {
      label: "Browse All Products",
      href: "/items",
      variant: "primary",
      icon: "arrow",
    },
    {
      label: "Browse by Department",
      href: "/categories",
      variant: "secondary",
      icon: "grid",
    },
  ],
};

/**
 * Popular search term suggestions for the Search Overlay drawer.
 * NOTE: Acts as the high-availability static baseline & zero-CLS fallback.
 * Dynamic aggregation via `/api/search/trending` is scheduled for Phase 26 in TODO.md.
 */
export const POPULAR_SEARCH_TERMS = [
  "Ergonomic Chair",
  "Mechanical Keyboard",
  "Noise-Cancelling",
  "Desk Lamp",
  "Leather Backpack",
  "Solid Walnut",
] as const;

/**
 * Re-export department categories so mega menu components can import from navigation SSOT.
 */
export { PRODUCT_CATEGORIES };
export type { ProductCategory };
