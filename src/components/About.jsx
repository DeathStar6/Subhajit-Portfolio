const About = () => {
  return (
    <section id="about" className="w-full h-screen px-0 lg:px-30">
      <div className="container mx-auto w-2/3 h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">About Me</h1>
        <ul className="text-base lg:text-2xl text-zinc-500 flex flex-col items-center justify-center gap-4 lg:gap-2 text-left lg:text-justify">
          <li>
            <span className="font-bold text-black">→</span> Passionate about{" "}
            <span className="font-bold text-black">AI</span> and{" "}
            <span className="font-bold text-black">
              front-end web development
            </span>
            , I thrive on solving problems and learning new technologies.
          </li>
          <li>
            <span className="font-bold text-black">→</span> Eager to gain
            hands-on experience and collaborate with others, I'm excited to push
            my skills further in hackathons while creating innovative solutions.
          </li>
          <li>
            <span className="font-bold text-black">→</span> Dedicated and detail-oriented, with strong
            problem-solving skills, the ability to work well in teams, and a
            commitment to continuous learning in mathematics, technology, and
            communication, highly-motivated employee with desire to take on new
            challenges.
          </li>
          <li>
            <span className="font-bold text-black">→</span> Strong work ethic, adaptability, and exceptional
            interpersonal skills. Adept at working effectively unsupervised and
            quickly mastering new skills.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
