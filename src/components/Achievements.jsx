const Achievements = () => {
  return (
    <section id="achievements" className="w-full h-screen px-0 lg:px-30">
      <div className="container mx-auto w-2/3 h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">Achievements</h1>
        <ul className="text-base lg:text-2xl text-zinc-500 flex flex-col items-start justify-center gap-4 lg:gap-2 text-left lg:text-justify">
          <li>
            <span className="font-bold text-black">→ </span>
            <span className="text-zinc-400 font-bold">Leetcode </span>– Solved
            100+ problems on LeetCode, covering topics like Dynamic Programming,
            Graphs, Trees, and Advanced Data Structures.
          </li>
          <li>
            <span className="font-bold text-black">→ </span>
            <span className="text-zinc-400 font-bold">Leetcode </span>–
            Developed efficient solutions using optimized algorithms (Binary
            Search, DFS, BFS, Two Pointers, etc.).
          </li>
          <li>
            <span className="font-bold text-black">→ </span>
            <span className="text-zinc-400 font-bold">Leetcode </span>– Improved
            problem-solving speed by analyzing time and space complexity
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
