export default function Hero() {
  return (
    <div className="bg-black pt-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 p-6">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold leading-tight text-white">
            Crack Competitive Exams with Hybrid Learning
          </h1>

          <p className="mt-4 text-white">
            Offline + Live + Recorded classes with expert guidance.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-white text-gray-800 px-6 py-3 rounded-lg">
              Explore Courses
            </button>

            <button className="bg-white text-gray-800 border border-gray-300 px-6 py-3 rounded-lg">
              Free Demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE WITH OVERLAY */}
        <div className="relative">
          <img
            src="/assets/images/coaching.jpeg"
            alt="hero"
            className="rounded-xl shadow-lg w-full h-full object-cover"
          />

          {/* OVERLAY TEXT */}
          <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
            <h2 className="text-white text-2xl font-semibold text-center px-4">
              Learn Anytime, Anywhere
            </h2>
          </div>
        </div>

      </div>
    </div>
  );
}