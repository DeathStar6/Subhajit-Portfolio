// PROJECTS
const PROJECTS = [
  {
    title: "LLM-Powered Query System For Policy Docs",
    desc: {
      line1:
        "• Developed a natural language query system using a Large Language Model (LLM) for extracting structured answers from unstructured documents (PDFS, Word files, emails) related to insurance policies, legal documents, and HR forms.",
      line2:
        "• Frontend: Built with Next.js, responsive layout",
      line3:
        "• Backend: Integrated with a local API using Bearer Authentication",
    },
    tags: [
      "NextJS",
      "Gemini AI",
      "Authentication",
    ],
  },
  {
    title: "University Landing Page",
    desc: {
      line1:
        "• Built a clean, responsive landing page for a university website using the MERN stack.",
      line2:
        "• Focused on user interface design, component reusability, and seamless frontend-backend integration.",
      line3:
        "• Tech Stack: MongoDB, Express.js, React.js, Node.js",
    },
    tags: [
      "MongoDB",
      "ReactJS",
      "NodeJS",
      "ExpressJS",
    ],
  },
];


const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full min-h-screen px-2 py-10 lg:px-30 lg:py-30"
    >
      <div className="container mx-auto w-full h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">Projects</h1>
        <div className="w-full lg:w-2/3 flex flex-col items-center justify-center gap-4 mx-auto">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className="max-w-[390px] lg:max-w-7xl h-auto bg-white p-6 border-2 border-zinc-500 rounded-xl "
            >
              <div className="h-full w-full flex flex-col lg:flex-row">
                <div className="w-full lg:w-1/2 flex flex-col gap-1">
                  <h3 className="w-full text-zinc-800 text-xl lg:text-2xl font-bold mb-4 tracking-wide">
                    {project.title}
                  </h3>
                  <h3 className="w-full flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <p
                        key={i}
                        className="text-white bg-zinc-800 text-sm tracking-wide px-3 py-1 rounded"
                      >
                        {tag}
                      </p>
                    ))}
                  </h3>
                </div>
                <div className="w-full lg:w-1/2 flex flex-col gap-1">
                  <div className="w-full flex gap-1 justify-between">
                    <div className="w-full text-sm lg:text-xl text-left text-zinc-800 bg-zinc-100 border-2 border-zinc-300 rounded flex flex-col items-start justify-center gap-4 p-2">
                      <p>{project.desc.line1}</p>

                      <p>{project.desc.line2}</p>

                      <p>{project.desc.line3}</p>

                      <p>{project.desc.line4}</p>
                    </div>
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

export default Projects;
