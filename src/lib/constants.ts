export const SITE = {
  name: "Houss_BRS",
  title: "Houss_BRS Photography",
  description:
    "Luxury photography in Djerba, Tunisia. Capturing the soul of architectural and lifestyle moments with cinematic precision.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://houss-brs.com",
  location: "Djerba, Tunisia",
  email: "hello@houss-brs.com",
  phone: "+216 XX XXX XXX",
  whatsapp: "+216XXXXXXXX",
  instagram: "https://instagram.com/houss_brs",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: "LayoutDashboard" },
  { href: "/admin/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/admin/bookings", label: "Bookings", icon: "Calendar" },
  { href: "/admin/clients", label: "Clients", icon: "Users" },
  { href: "/admin/galleries", label: "Galleries", icon: "Images" },
  { href: "/admin/portfolio", label: "Portfolio", icon: "Camera" },
  { href: "/admin/messages", label: "Messages", icon: "Mail" },
] as const;

export const CLIENT_NAV = [
  { href: "/client", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/client/galleries", label: "My Galleries", icon: "Images" },
  { href: "/client/bookings", label: "Bookings", icon: "Calendar" },
  { href: "/client/favorites", label: "Favorites", icon: "Heart" },
] as const;

export const PORTFOLIO_CATEGORIES = [
  "Wedding",
  "Portrait",
  "Fashion",
  "Architecture",
  "Drone",
  "Lifestyle",
] as const;
