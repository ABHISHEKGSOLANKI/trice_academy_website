import courses from "../../data/coursesData";

export default function Courses() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">Our Courses</h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {courses.map((course, index) => (
            <div key={index} className="bg-gray-200 shadow-lg p-6 rounded-xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold">{course.title}</h3>
              <p className="text-gray-600 mt-2">{course.desc}</p>

              <button className="mt-4 text-primary font-semibold">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};