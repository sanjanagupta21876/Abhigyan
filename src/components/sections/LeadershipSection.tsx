import Image from "next/image";
import { LEADERSHIP_TEAM } from "@/data/abhigyanData";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LeadershipSection() {
  return (
    <section
      id="team"
      className="border-y border-[#D8E7F8] bg-[#F4F8FE] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Leadership Team and Mentors"
          titlePrimary="Experience That"
          titleAccent="Leads the Way."
          description="Seasoned corporate trainers, strategists, academic leaders, and enterprise technology advisors guiding every learning and leadership intervention."
        />

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {LEADERSHIP_TEAM.map((member) => (
            <StaggerItem key={member.name}>
              <article className="flex h-full flex-col rounded-2xl border border-[#DCE8F6] border-t-[3px] border-t-[#F09A35] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2469B5]/40 hover:border-t-[#F09A35] hover:shadow-md sm:p-7">
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#D4E4F7] bg-[#E5F1FF] shadow-xs sm:h-24 sm:w-24">
                    <Image
                      src={member.image}
                      alt={`${member.name} – ${member.designation}`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2469B5] sm:text-xl">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#D88420]">
                      {member.designation}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {member.bio}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
