import { useMemo, useState } from "react";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import CourseCards from "../components/home/Courses";
import courses from "../data/coursesData";

const filterOptions = ["All", "Technical", "Competitive", "Software"];

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredCourses = useMemo(() => {
    if (activeFilter === "All") {
      return courses;
    }

    return courses.filter((course) => course.category === activeFilter);
  }, [activeFilter]);

  return (
    <Container>
      <section className="section-shell px-6 py-10 sm:px-8">
        <SectionTitle
          description="Compare course goals, delivery modes, durations, and batch intensity before choosing where to invest your preparation time."
          eyebrow="All programs"
          title="Choose the course that matches your exam target or job-oriented skill goal."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-teal-700 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:text-teal-800"
              }`}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <div className="-mt-2">
        <CourseCards courses={filteredCourses} showHeader={false} />
      </div>
    </Container>
  );
}
