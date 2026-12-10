/** Primary navigation (SRS §5.2). Order and labels follow the SRS. */
export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: readonly NavItem[];
};

/**
 * Primary navigation. The content guide (§10) lists nine destinations; to keep
 * the header to one calm row, About Us / Ministries / Testimonies share a
 * dropdown. The footer lists all nine.
 */
export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about", description: "Our story, mandate, leadership and values" },
      { label: "Ministries", href: "/ministries", description: "Find your place and serve with purpose" },
      { label: "Testimonies", href: "/testimonies", description: "Stories of God's faithfulness" },
    ],
  },
  { label: "Our Branches", href: "/branches" },
  { label: "Events", href: "/events" },
  { label: "Charity", href: "/charity" },
  { label: "Media", href: "/media" },
  { label: "Contact Us", href: "/contact" },
] as const;

/** The visually prominent registration link (SRS §5.2). */
export const registerNav: NavItem = { label: "Register", href: "/register" };

/** Guide §10 — footer "Explore" list, in the guide's order. */
export const footerNav = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Ministries", href: "/ministries" },
    { label: "Our Branches", href: "/branches" },
    { label: "Events", href: "/events" },
    { label: "Charity", href: "/charity" },
    { label: "Testimonies", href: "/testimonies" },
    { label: "Media", href: "/media" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

/** Active-state helper shared by desktop and mobile navigation. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
