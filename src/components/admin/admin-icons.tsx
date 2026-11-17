import { BellRing, CalendarDays, Church, GalleryHorizontal, Inbox, LayoutDashboard, Megaphone, ShieldCheck, Ticket } from "lucide-react";

export const adminIcons = {
  LayoutDashboard,
  CalendarDays,
  Ticket,
  Megaphone,
  GalleryHorizontal,
  Church,
  Inbox,
  BellRing,
  ShieldCheck,
} as const;

export type AdminIconName = keyof typeof adminIcons;
