import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBannerAnnouncement } from "@/server/queries/announcements";

/** Current announcement banner (FR-04/05). Renders nothing when none is active. */
export async function AnnouncementBanner() {
  const a = await getBannerAnnouncement();
  if (!a) return null;
  return (
    <aside aria-label="Announcement" className="relative overflow-hidden bg-champagne">
      <div className="container-site flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:py-7">
        <p className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gold-deep">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-gold-deep" />
            </span>
            Announcement
          </span>
          <span className="font-display text-[1.375rem] leading-snug font-semibold text-kingdom md:text-2xl">
            {a.content}
          </span>
        </p>
        {a.linkUrl ? (
          <Link
            href={a.linkUrl}
            className="group inline-flex shrink-0 items-center gap-2 self-start font-semibold text-royal md:self-auto"
          >
            <span className="link-underline">{a.linkLabel ?? "Learn more"}</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
