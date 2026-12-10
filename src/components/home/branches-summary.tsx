import { congregations, getActiveBranches } from "@/server/queries/branches";
import { about, home } from "@/content/site";
import { BranchTimetable } from "@/components/shared/branch-timetable";
import { MediaImage } from "@/components/shared/media-image";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";

/** Branch and service-time summary with a link to Our Branches (FR-57). */
export async function BranchesSummary() {
  const branches = await getActiveBranches();
  const local = congregations(branches);
  return (
    <section aria-labelledby="branches-title" className="bg-champagne-50 py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          id="branches-title"
          title={home.branches.heading}
          intro={home.branches.body}
          action={{ href: "/branches", label: home.branches.cta }}
        />
        <Reveal className="mt-12">
          <figure className="relative isolate overflow-hidden rounded-frame">
            <div className="relative aspect-[16/8] md:aspect-[21/7]">
              <MediaImage
                src={about.branchPhoto.url}
                alt={about.branchPhoto.alt}
                fill
                sizes="100vw"
                style={{ objectPosition: "50% 55%" }}
              />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,12,45,.92)_0%,rgba(26,12,45,.55)_55%,rgba(26,12,45,.1)_100%)]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-9">
              <p className="label-gold">Our branches</p>
              <p className="mt-2 max-w-lg font-display text-2xl leading-tight text-white md:text-3xl">
                {about.branchPhoto.caption}
              </p>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="mt-12">
          <BranchTimetable branches={local} />
        </Reveal>
      </div>
    </section>
  );
}
