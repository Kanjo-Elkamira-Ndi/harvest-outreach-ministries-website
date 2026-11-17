/** Primary navigation (SRS §5.2). Order and labels follow the SRS. */
export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: readonly NavItem[];
};

export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  {
    label: "Our Branches",
    href: "/branches",
    children: [
      {
        label: "Branches in Cameroon",
        href: "/branches",
        description: "Locations, mid-week and Sunday service times",
      },
      {
        label: "Harvest Tribe Global",
        href: "/harvest-tribe-global",
        description: "Our upcoming branch in the USA",
      },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "School of Ministry", href: "/school-of-ministry" },
  { label: "Contact Us", href: "/contact" },
] as const;

/** The visually prominent registration link (SRS §5.2). */
export const registerNav: NavItem = { label: "Register", href: "/register" };

export const footerNav = {
  explore: [
    { label: "About Us", href: "/about" },
    { label: "Ministries", href: "/ministries" },
    { label: "School of Ministry", href: "/school-of-ministry" },
    { label: "Events", href: "/events" },
  ],
  visit: [
    { label: "Our Branches", href: "/branches" },
    { label: "Harvest Tribe Global", href: "/harvest-tribe-global" },
    { label: "Register for an event", href: "/register" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

/** Active-state helper shared by desktop and mobile navigation. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
