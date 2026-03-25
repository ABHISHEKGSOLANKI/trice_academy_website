import faculty from "../../data/facultyData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

export default function Faculty() {
  return (
    <section className="py-8">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            description="Every course needs faculty who can teach concepts, analyze performance, and simplify the next step for students under pressure."
            eyebrow="Faculty"
            title="Mentors who teach for understanding and coach for outcomes."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {faculty.map((member) => (
              <article key={member.name} className="rounded-[28px] border border-slate-200 bg-white p-6">
                <div className="h-14 w-14 rounded-2xl bg-teal-100 text-center text-xl font-bold leading-[56px] text-teal-800">
                  {member.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{member.name}</h3>
                <p className="mt-2 text-sm font-medium text-teal-700">{member.title}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{member.expertise}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
