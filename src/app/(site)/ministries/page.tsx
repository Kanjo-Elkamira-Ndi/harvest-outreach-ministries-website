import Link from "next/link";
import { ministries, schoolOfMinistry } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { Pending } from "@/components/shared/pending";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ministries",
  description: "The departments, arms and training programmes of Harvest Outreach Ministries International.",
  path: "/ministries",
});

export default function MinistriesPage() {
  return (
    <>
      <PageHero title="Ministries" intro="The departments and arms of the ministry, and the training programmes that equip believers for service." />
      <section aria-labelledby="departments" className="bg-white py-20 md:py-28">
        <div className="container-site">
          <h2 id="departments" className="font-display text-display-md text-kingdom">Departments and arms</h2>
          <Stagger as="ul" className="mt-12 grid border-t border-hairline md:grid-cols-2">
            {ministries.map((m, i) => (
              <StaggerItem as="li" key={i} className="border-b border-hairline py-8 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <h3 className="font-display text-2xl font-semibold text-kingdom"><Pending value={m.name} /></h3>
                <Pending as="p" value={m.description} className="mt-2 block text-charcoal/80" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section aria-labelledby="training" className="bg-champagne py-20 md:py-28">
        <div className="container-site max-w-3xl">
          <h2 id="training" className="font-display text-display-md text-kingdom">Training programmes</h2>
          <p className="mt-6 text-lg text-charcoal/85">
            Our major training programme is the School of Ministry. {schoolOfMinistry.headline}. {schoolOfMinistry.tagline}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link href="/school-of-ministry">School of Ministry</Link></Button>
            <Button asChild variant="outline" className="bg-transparent"><Link href="/register?event=school-of-ministry">Register</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
