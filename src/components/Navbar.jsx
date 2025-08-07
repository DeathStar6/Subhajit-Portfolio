import { useState } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { MdClose } from "react-icons/md";

// LINKS
const LINKS = [
  {
    link: "#hero",
    text: "Home",
  },
  {
    link: "#about",
    text: "About",
  },
  {
    link: "#projects",
    text: "Projects",
  },
  {
    link: "#skills",
    text: "Skills",
  },
  {
    link: "#education",
    text: "Education",
  },
  {
    link: "#achievements",
    text: "Achievements",
  },
  {
    link: "#contact",
    text: "Contact Me",
  },
];

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handletoggleNavbar = () => {
    setIsNavOpen(!isNavOpen);
    console.log(isNavOpen);
  };

  return (
    <header className="z-50 fixed top-0 right-0 text-black bg-transparent lg:bg-white h-20 lg:h-28 w-full px-2 lg:px-12 xl:px-30">
      <div className="container mx-auto w-full h-full flex">
        {/* Left */}
        <div className="w-1/5 h-full flex flex-1 items-center justify-between lg:justify-start">
          <a href="#hero">
            <div className="cursor-pointer w-12 h-12 text-xl text-white bg-black rounded-full flex items-center justify-center">
              SC
            </div>
          </a>
          <div
            onClick={handletoggleNavbar}
            className="lg:hidden cursor-pointer w-12 h-12 text-xl text-white bg-black rounded-full flex items-center justify-center"
          >
            <HiOutlineMenu size={25} />
          </div>
        </div>

        {/* Middle */}
        <nav className="hidden w-3/5 h-full lg:flex items-center justify-center">
          <ul className="text-black flex items-center justify-center gap-10">
            <a href="#hero">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                Home
              </li>
            </a>
            <a href="#about">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                About
              </li>
            </a>
            <a href="#projects">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                Projects
              </li>
            </a>
            <a href="#skills">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                Skills
              </li>
            </a>
            <a href="#education">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                Education
              </li>
            </a>
            <a href="#achievements">
              <li className="relative cursor-pointer transition-all duration-300 ease-in-out before:transition-[width] before:duration-500 before:absolute before-left-0 before:bottom-0 before:bg-stone-700 before:h-[2px] before:w-0 hover:before:w-full origin-left">
                Achievements
              </li>
            </a>
          </ul>
        </nav>

        {/* Right */}
        <div className="hidden w-1/5 h-full lg:flex items-center justify-end">
          <a href="#contact">
            <button className="cursor-pointer text-base text-white bg-black transition-all duration-300 hover:scale-110 rounded-full flex items-center justify-center px-3 py-2">
              Contact Me
            </button>
          </a>
        </div>

        {/* Mobile Nav */}
        <div
          className={`fixed top-0 right-0 w-full md:w-2/3 lg:w-1/2 xl:w-1/3 h-screen bg-black/10 backdrop-blur-2xl transition-all duration-500 ${
            isNavOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="relative w-full h-full bg-transparent flex items-center justify-center">
            <nav className="w-full h-full flex items-center justify-center">
              <ul className="text-black text-xl lg:text-2xl flex flex-col items-center justify-center gap-5 lg:gap-10">
                {LINKS.map((item, i) => (
                  <a key={i} onClick={handletoggleNavbar} href={item.link}>
                    {item.text}
                  </a>
                ))}
              </ul>
            </nav>
            <button
              onClick={handletoggleNavbar}
              className="absolute cursor-pointer top-0 right-0 text-black p-4"
            >
              <MdClose size={35} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
