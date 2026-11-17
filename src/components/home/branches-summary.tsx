import { getActiveBranches } from "@/server/queries/branches";
import { BranchTimetable } from "@/components/shared/branch-timetable";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";

/** Branch and service-time summary with a link to Our Branches (FR-57). */
export async function BranchesSummary() {
  const branches = await getActiveBranches();
  const cameroon = branches.filter((b) => b.countryCode === "CM");
  return (
    <section aria-labelledby="branches-title" className="bg-white py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          id="branches-title"
          title="Worship with us"
          intro={`${cameroon.length === 3 ? "Three branches" : "Our branches"} across Yaoundé, each with a mid-week service and Sunday worship.`}
          action={{ href: "/branches", label: "Our branches" }}
        />
        <Reveal className="mt-12">
          <BranchTimetable branches={cameroon} />
        </Reveal>
      </div>
    </section>
  );
}
