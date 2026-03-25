import { ArrowRight, CalendarRange, Clock3, MonitorPlay } from "lucide-react";
import { Link } from "react-router-dom";
import allCourses from "../../data/coursesData";
import Button from "../common/Button";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function CourseCard({ course }) {
  return (
    <article className="flex h-full flex-col rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-teal-700">
          {course.category}
        </span>
        <span className="text-sm font-medium text-slate-500">{course.fees}</span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{course.title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-600">{course.shortDescription}</p>

      <div className="mt-6 grid gap-3 text-sm text-slate-600">
        <p className="inline-flex items-center gap-2">
          <Clock3 size={16} className="text-teal-700" />
          {course.duration}
        </p>
        <p className="inline-flex items-center gap-2">
          <MonitorPlay size={16} className="text-teal-700" />
          {course.mode}
        </p>
        <p className="inline-flex items-center gap-2">
          <CalendarRange size={16} className="text-teal-700" />
          {course.schedule}
        </p>
      </div>

      <ul className="mt-6 space-y-2 text-sm text-slate-600">
        {course.outcomes.map((item) => (
          <li key={item} className="inline-flex items-start gap-2">
            <span className="mt-2 h-2 w-2 rounded-full bg-amber-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button className="gap-2" to={`/courses/${course.slug}`}>
          View Details
          <ArrowRight size={16} />
        </Button>
        <Button to="/contact?intent=demo" variant="secondary">
          Book Demo
        </Button>
      </div>
    </article>
  );
}

export default function Courses({ courses = allCourses, limit, showHeader = true }) {
  const visibleCourses = typeof limit === "number" ? courses.slice(0, limit) : courses;

  return (
    <section className="py-8" id="courses">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          {showHeader ? (
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionTitle
                description="Each track is built with a clear audience, delivery model, and outcome so students know exactly what they are enrolling in."
                eyebrow="Programs"
                title="Courses built around outcomes, batch rhythm, and exam reality."
              />
              <Link className="text-sm font-semibold text-teal-700 transition hover:text-teal-800" to="/courses">
                View all courses
              </Link>
            </div>
          ) : null}
          <div className="mt-10 grid gap-6 xl:grid-cols-3">
            {visibleCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
