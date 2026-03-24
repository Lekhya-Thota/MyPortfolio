export default function Stats() {
  const data = [
    { num: "10+", label: "ML Experiments" },
    { num: "9.22", label: "GPA" },
    { num: "5+", label: "Wins" },
    { num: "3+", label: "Projects" },
  ];

  return (
    <div className="px-6 py-16 flex justify-center">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {data.map((d, i) => (
          <div key={i} className="glass p-6 text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-violet-600">{d.num}</h3>
            <p>{d.label}</p>
          </div>
        ))}

      </div>
    </div>
  );
}