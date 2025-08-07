import { FaPhone } from "react-icons/fa6";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";

const Contact = () => {
  return (
    <section id="contact" className="w-full h-screen px-0 lg:px-30">
      <div className="container mx-auto w-2/3 h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">Contact Me</h1>
        <ul className="bg-white text-base lg:text-2xl text-zinc-500 flex flex-col items-center justify-center gap-6 text-left lg:text-justify px-5 py-3">
          <li className="flex flex-col items-center justify-center gap-2">
            <MdOutlineEmail size={45} />
            <a
              href="mailto:jaainsahiil@gmail.com"
              className="cursor-pointer text-2xl lg:text-5xl text-zinc-400 hover:text-zinc-600 transition-colors duration-300 font-bold tracking-wide"
            >
              subhajitc939@gmail.com
            </a>
          </li>
          <li className="flex flex-col items-center justify-center gap-2">
            <FaPhone size={25} />
            <a
              href="tel:+918585032046"
              className="text-2xl lg:text-4xl text-zinc-400 hover:text-zinc-600 transition-colors duration-300 font-bold tracking-wider"
            >
              +91 8585032046
            </a>
          </li>
          <li>
            <div className="grid grid-cols-2 gap-4 text-zinc-500">
              <a
                href="https://www.linkedin.com/in/subhajit-chatterjee-a2b952222"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-2 border-2 rounded-full hover:text-white hover:bg-black hover:scale-95 transition-all duration-300"
              >
                <FaLinkedinIn size={25} />
              </a>
              <a
                href="https://github.com/DeathStar6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-2 border-2 rounded-full hover:text-white hover:bg-black hover:scale-95 transition-all duration-300"
              >
                <FaGithub size={25} />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Contact;
