// EDUCATION
const EDUCATION = [
  {
    title: "Brainware University",
    presentedAt: "BTECH CSE",
    published: "Current CGPA: 8.3",
    year: "2024 - 2028",
  },
  {
    title: "Uluberia College",
    presentedAt: "BSC(G)",
    published: "CGPA : 7.1",
    year: 2023,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="w-full min-h-screen lg:h-screen px-5 lg:px-30 lg:pt-20"
    >
      <div className="container mx-auto w-full h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">Education</h1>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mx-auto">
          {EDUCATION.map((pub, i) => (
            <div
              key={i}
              className="max-w-[390px] lg:max-w-7xl h-auto bg-gradient-to-b from-zinc-600/10 via-zinc-400/20 to-zinc-600/30 text-zinc-800 p-6 rounded-xl shadow-md shadow-black"
            >
              <div className="relative h-full w-full">
                <h3 className="text-xl lg:text-2xl font-bold mb-4 tracking-wide">
                  {pub.title}
                </h3>

                <div className="w-full flex flex-col gap-1">
                  <div className="w-full flex flex-col gap-1 justify-between">
                    <p className="text-sm lg:text-lg text-black border-2 border-zinc-600 rounded flex-1 p-2">
                      {pub.presentedAt}
                    </p>
                    <p className="text-sm lg:text-lg text-black border-2 border-zinc-600 rounded p-2">
                      {pub.year}
                    </p>
                  </div>
                  <div className="">
                    <p className="text-sm lg:text-lg text-black border-2 border-zinc-600 rounded flex-1 p-2">
                      {pub.published}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
