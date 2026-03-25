import testimonials from "../../data/testimonialsData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

export default function Testimonials() {
  return (
    <section className="py-8">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            description="Student feedback consistently points to the same strengths: planning clarity, steady practice, and faster doubt resolution."
            eyebrow="Student voices"
            title="What learners say after studying inside the Trice system."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-[30px] bg-gradient-to-br from-white to-teal-50 p-6 shadow-sm">
                <p className="text-lg leading-8 text-slate-700">"{item.quote}"</p>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="font-semibold text-slate-950">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
