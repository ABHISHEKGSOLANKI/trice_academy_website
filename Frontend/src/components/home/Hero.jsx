import { ArrowRight, CalendarDays, GraduationCap, PlayCircle } from "lucide-react";
import Button from "../common/Button";
import Container from "../common/Container";

const heroPoints = [
  "Hybrid learning with classroom, live and recorded support",
  "Batch discipline, tests, doubt solving and faculty mentoring",
  "Built for serious aspirants targeting competitive results",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container>
        <div className="section-shell brand-grid grid gap-12 overflow-hidden rounded-[36px] px-6 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-14">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900">
              <CalendarDays size={16} />
              April 2026 batches now open
            </div>
            <h1 className="text-balance text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Prepare with a system, not guesswork.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Trice Academy helps students prepare for competitive exams and job-oriented software tracks through
              hybrid coaching, structured revision, and result-driven mentoring.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="gap-2" to="/courses">
                Explore Courses
                <ArrowRight size={16} />
              </Button>
              <Button className="gap-2" to="/contact?intent=demo" variant="secondary">
                <PlayCircle size={16} />
                Book Free Demo
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroPoints.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-600">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-6 top-8 hidden h-32 w-32 rounded-full bg-teal-200/50 blur-3xl sm:block" />
            <div className="absolute -left-6 bottom-8 hidden h-24 w-24 rounded-full bg-amber-300/40 blur-3xl sm:block" />
            <div className="relative overflow-hidden rounded-[32px] bg-slate-950 p-3 shadow-2xl shadow-slate-900/20">
              <img
                alt="Students attending Trice Academy coaching"
                className="h-[440px] w-full rounded-[24px] object-cover"
                src="/assets/images/triceheroimage.jpeg"
              />
              <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-white/10 bg-slate-950/78 p-5 text-white backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-teal-300">Result-ready ecosystem</p>
                    <h2 className="mt-2 text-2xl font-semibold">Daily momentum. Weekly review. Long-term consistency.</h2>
                  </div>
                  <GraduationCap className="shrink-0 text-amber-300" size={32} />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="rounded-2xl bg-white/8 px-3 py-4">
                    <p className="text-2xl font-bold">3</p>
                    <p className="mt-1 text-slate-300">core tracks</p>
                  </div>
                  <div className="rounded-2xl bg-white/8 px-3 py-4">
                    <p className="text-2xl font-bold">1:1</p>
                    <p className="mt-1 text-slate-300">guidance touchpoints</p>
                  </div>
                  <div className="rounded-2xl bg-white/8 px-3 py-4">
                    <p className="text-2xl font-bold">100%</p>
                    <p className="mt-1 text-slate-300">practice-oriented</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
