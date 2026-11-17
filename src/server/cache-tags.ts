/** Cache tags shared by public queries (readers) and admin mutations (writers). */
export const CacheTags = {
  events: "events",
  slides: "carousel-slides",
  announcements: "announcements",
  branches: "branches",
} as const;
