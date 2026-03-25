import { BarChart3, BookMarked, GraduationCap, ShieldCheck } from "lucide-react";
import Container from "../common/Container";

const metrics = [
  { icon: GraduationCap, value: "1,000+", label: "learners trained across career-focused batches" },
  { icon: BookMarked, value: "500+", label: "hours of concept, practice and revision support" },
  { icon: BarChart3, value: "Weekly", label: "tests, analysis and progress review cycles" },
  { icon: ShieldCheck, value: "Hybrid", label: "classroom, live, recordings and doubt support" },
];

export default function TrustStrip() {
  return (
    <section className="py-8">
      <Container>
        <div className="section-shell grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;

            return (
              <div key={metric.label} className="rounded-3xl bg-white/80 p-5">
                <IconComponent className="text-teal-700" size={22} />
                <p className="mt-4 text-2xl font-bold text-slate-950">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{metric.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
