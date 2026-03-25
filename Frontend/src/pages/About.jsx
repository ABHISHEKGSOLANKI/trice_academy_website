import { BookOpenCheck, Building2, Lightbulb, Users } from "lucide-react";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";

const values = [
  {
    icon: BookOpenCheck,
    title: "Academic clarity",
    description: "Teaching is expected to reduce confusion, not increase it. Every class must move the learner forward.",
  },
  {
    icon: Users,
    title: "Mentor accountability",
    description: "Preparation improves faster when faculty review where students are slipping and intervene early.",
  },
  {
    icon: Lightbulb,
    title: "Practical improvement",
    description: "The goal is not passive content consumption. It is measurable progress through revision and tests.",
  },
  {
    icon: Building2,
    title: "Career orientation",
    description: "Courses are tied to exam outcomes, employability, and the realities students face outside the classroom.",
  },
];

export default function About() {
  return (
    <Container>
      <section className="section-shell px-6 py-10 sm:px-8">
        <SectionTitle
          description="Trice Academy exists to give students a serious, practical preparation environment for competitive exams and job-oriented technical learning."
          eyebrow="About Trice"
          title="A focused academy for learners who want structure, support, and progress."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] bg-slate-950 p-8 text-white">
            <p className="text-sm uppercase tracking-[0.28em] text-teal-300">Mission</p>
            <p className="mt-4 text-lg leading-8 text-slate-200">
              Deliver high-quality coaching that blends concept teaching, disciplined practice, and mentoring so
              learners are better prepared for high-stakes exams and career transitions.
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-300">
              The academy model is simple: teach clearly, review honestly, keep students consistent, and make the next
              step visible. That is the standard applied across each batch and course format.
            </p>
          </div>
          <div className="rounded-[30px] bg-white p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-700">What students can expect</p>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li>Hybrid learning through classroom sessions, live classes, and recorded support.</li>
              <li>Batch plans that include tests, practice sheets, revision support, and doubt-solving.</li>
              <li>Guidance aligned with exam timelines, job-oriented outcomes, and student capacity.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {values.map((value) => {
          const IconComponent = value.icon;

          return (
            <article key={value.title} className="section-shell p-6">
              <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-700">
                <IconComponent size={22} />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
            </article>
          );
        })}
      </section>
    </Container>
  );
}
