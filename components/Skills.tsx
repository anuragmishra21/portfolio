export default function Skills() {

  const skills = [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Python",
    "C++",
    "Data Structures",
    "Software Engineering",
    "Agentic AI",
    "Research"
  ];

  return (

    <section
      id="skills"
      className="bg-slate-900 text-white py-24"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-5">

          {skills.map((skill) => (

            <div
              key={skill}
              className="bg-slate-800 px-6 py-3 rounded-full hover:bg-blue-600 transition"
            >
              {skill}
            </div>

          ))}

        </div>

      </div>

    </section>

  );

}