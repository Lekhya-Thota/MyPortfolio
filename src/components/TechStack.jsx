export default function TechStack() {
  const groups = [
    { cat: "Logic", skills: ["Python", "C++", "Java", "DSA"], color: "tile-violet" },
    { cat: "Intelligence", skills: ["PyTorch", "TensorFlow", "OpenCV", "NLTK"], color: "tile-pink" },
    { cat: "Systems", skills: ["FastAPI", "Node.js", "React", "SQL"], color: "tile-cyan" },
    { cat: "Operations", skills: ["Git", "GitHub", "Arduino", "VS Code"], color: "tile-amber" }
  ];

  return (
    <section className="py-32 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {groups.map((group, i) => (
            <div key={i} className="flex flex-col items-center lg:items-start">
              <h4 className="text-[10px] font-black uppercase tracking-[0.6em] mb-10 opacity-40 text-white italic">
                // {group.cat}
              </h4>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {group.skills.map(skill => (
                  <button key={skill} className={`pop-tile ${group.color}`}>
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}