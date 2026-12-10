import { congregations, getActiveBranches } from "@/server/queries/branches";
import { home } from "@/content/site";
import { BranchTimetable } from "@/components/shared/branch-timetable";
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
          <BranchTimetable branches={local} />
        </Reveal>
      </div>
    </section>
  );
}
