import { ArrowLeft, CalendarRange, CircleCheckBig, Clock3, MonitorPlay, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import courses, { getCourseBySlug } from "../data/coursesData";

export default function CourseDetails() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);

  if (!course) {
    return (
      <Container>
        <div className="section-shell px-6 py-12 text-center sm:px-8">
          <h1 className="text-3xl font-bold text-slate-950">Course not found</h1>
          <p className="mt-4 text-slate-600">The requested course page does not exist or the link is outdated.</p>
          <Button className="mt-6" to="/courses">
            Back to courses
          </Button>
        </div>
      </Container>
    );
  }

  const relatedCourses = courses.filter((item) => item.slug !== course.slug).slice(0, 2);

  return (
    <Container>
      <section className="section-shell px-6 py-10 sm:px-8">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700" to="/courses">
          <ArrowLeft size={16} />
          Back to courses
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-900">
              {course.category}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              {course.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{course.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] bg-teal-50 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                  <Clock3 size={16} />
                  Duration
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{course.duration}</p>
              </div>
              <div className="rounded-[28px] bg-teal-50 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                  <MonitorPlay size={16} />
                  Mode
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{course.mode}</p>
              </div>
              <div className="rounded-[28px] bg-amber-50 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900">
                  <CalendarRange size={16} />
                  Schedule
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{course.schedule}</p>
              </div>
              <div className="rounded-[28px] bg-amber-50 p-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900">
                  <Users size={16} />
                  Best for
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{course.audience}</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[32px] bg-slate-950 p-6 text-white">
            <p className="text-sm uppercase tracking-[0.28em] text-teal-300">Enrollment snapshot</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-3xl bg-white/8 p-4">
                <p className="text-sm text-slate-300">Fees</p>
                <p className="mt-2 text-2xl font-bold">{course.fees}</p>
              </div>
              <div className="rounded-3xl bg-white/8 p-4">
                <p className="text-sm text-slate-300">Students trained</p>
                <p className="mt-2 text-2xl font-bold">{course.metrics.students}</p>
              </div>
              <div className="rounded-3xl bg-white/8 p-4">
                <p className="text-sm text-slate-300">Sessions mapped</p>
                <p className="mt-2 text-2xl font-bold">{course.metrics.sessions}</p>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <Button className="w-full justify-center" to="/contact?intent=demo">
                Book Free Demo
              </Button>
              <Button className="w-full justify-center" to="/contact" variant="secondary">
                Talk To Counsellor
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="section-shell px-6 py-10 sm:px-8">
          <h2 className="text-2xl font-bold text-slate-950">What the course includes</h2>
          <ul className="mt-6 space-y-4">
            {course.highlights.map((item) => (
              <li key={item} className="inline-flex items-start gap-3 text-sm leading-7 text-slate-600">
                <CircleCheckBig className="mt-1 shrink-0 text-teal-700" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-bold text-slate-950">Core syllabus blocks</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {course.syllabus.map((item) => (
              <li key={item} className="rounded-[24px] border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-600">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="section-shell px-6 py-10 sm:px-8">
          <h2 className="text-2xl font-bold text-slate-950">Upcoming batches</h2>
          <div className="mt-6 space-y-4">
            {course.batches.map((batch) => (
              <div key={batch.name} className="rounded-[26px] border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{batch.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">Starts {batch.start}</p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
                    {batch.seats}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold text-slate-950">You may also consider</h2>
            <div className="mt-6 space-y-4">
              {relatedCourses.map((item) => (
                <Link
                  key={item.slug}
                  className="block rounded-[26px] border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-lg"
                  to={`/courses/${item.slug}`}
                >
                  <p className="text-lg font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
