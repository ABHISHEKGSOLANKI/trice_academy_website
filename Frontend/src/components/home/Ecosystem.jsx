const features = [
  "Classroom Learning",
  "Live Classes",
  "Recorded Sessions",
  "Test Series",
  "Doubt Solving",
];

export default function Ecosystem() {
  return (
    <div className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center">Learning Ecosystem</h2>

      <div className="grid md:grid-cols-5 gap-6 mt-10 max-w-6xl mx-auto">
        {features.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow text-center">
            <p className="font-semibold">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
