const Team = () => {
  const team = [
    "a",
    "b",
    "c",
    "d",
    // "f",
    // "g",
    // "h",
    // "i",
    // "j",
    // "k",
    // "l",
    // "m",
    // "n",
    // "o",
    // "p",
  ];

  return (
    <section className="section-spacing section-container flex flex-col gap-lg">
      <h2 className="section-title">Meet our Great Team</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {team.map((img, idx) => (
          <div key={idx} className="overflow-hidden rounded-xl shadow-md">
            <img
              src={`/images/png/team/${img}.png`}
              alt={`Team member ${idx + 1}`}
              className="w-full object-cover no-select"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
