import { BookOpenText, CircleHelp, LaptopMinimalCheck, PenSquare, Presentation, Video } from "lucide-react";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const features = [
  { icon: Presentation, title: "Classroom coaching", description: "In-person concept sessions and mentor visibility." },
  { icon: Video, title: "Live teaching", description: "Interactive sessions when students need remote access." },
  { icon: LaptopMinimalCheck, title: "Recorded backup", description: "Revision support for missed classes and last-mile review." },
  { icon: PenSquare, title: "Test series", description: "Topic tests, full-length mocks, and post-test review." },
  { icon: CircleHelp, title: "Doubt rooms", description: "Faster clarification loops so backlog does not pile up." },
  { icon: BookOpenText, title: "Study materials", description: "Worksheets, revision plans, and curated practice sets." },
];

export default function Ecosystem() {
  return (
    <section className="py-8">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            align="center"
            description="Students do better when the learning system extends beyond lectures. Trice bundles the tools needed to keep effort organized."
            eyebrow="Learning ecosystem"
            title="Everything around the class is designed to keep preparation moving."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const IconComponent = feature.icon;

              return (
                <div key={feature.title} className="rounded-[28px] bg-slate-950 p-6 text-white">
                  <IconComponent className="text-amber-300" size={22} />
                  <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
