import { ChartNoAxesColumn, Clock3, MessagesSquare, NotebookTabs } from "lucide-react";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const reasons = [
  {
    icon: NotebookTabs,
    title: "Structured preparation plans",
    description: "Every batch follows a mapped learning path with concept coverage, assignments, revision, and tests.",
  },
  {
    icon: MessagesSquare,
    title: "Doubt-solving that keeps pace",
    description: "Students get guided support for stuck topics instead of waiting until momentum is lost.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Performance review, not just attendance",
    description: "Test analysis and faculty feedback make weak areas visible early enough to improve.",
  },
  {
    icon: Clock3,
    title: "Hybrid flexibility for serious learners",
    description: "Classroom sessions, live delivery, and recordings help working students stay consistent.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-8">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            description="The platform is built around preparation discipline: clear teaching, test cycles, revision rhythm, and mentor-led accountability."
            eyebrow="Why students choose Trice"
            title="A coaching model designed to reduce confusion and increase consistency."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((reason) => {
              const IconComponent = reason.icon;

              return (
                <article key={reason.title} className="rounded-[28px] border border-slate-200 bg-white p-6">
                  <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-700">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{reason.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
