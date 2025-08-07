import React from "react";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { PiDownloadSimple } from "react-icons/pi";
import Resume from "../assets/resume/resume.pdf";

const Hero = () => {
  return (
    <section id="hero" className="w-full h-screen px-0 lg:px-30">
      <div className="container mx-auto w-full h-full flex">
        {/* Bottom */}
        <div className="relative scale-75 lg:scale-100 w-full h-full flex flex-col items-center justify-center gap-3 overflow-hidden">
          <div className="scale-100 animate-ring relative w-[400px] h-[400px] bg-transparent backdrop-blur-md rounded-full flex items-center justify-center overflow-hidden">
            <div className="relative w-12 h-12 bg-zinc-100 rounded-full rotate-45">
              <div className="absolute -translate-y-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute translate-x-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute translate-y-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute -translate-x-40 w-12 h-12 bg-zinc-100 rounded-full"></div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-70 bg-zinc-100"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-70 w-2 bg-zinc-100"></div>
            </div>
            <div className="absolute w-12 h-12 bg-zinc-100 rounded-full ">
              <div className="absolute -translate-y-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute translate-x-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute translate-y-40 w-12 h-12 bg-zinc-100 rounded-full"></div>
              <div className="absolute -translate-x-40 w-12 h-12 bg-zinc-100 rounded-full"></div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-70 bg-zinc-100"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-70 w-2 bg-zinc-100"></div>
            </div>
            <div className="absolute w-60 h-60 border-8 rounded-full border-zinc-100"></div>
          </div>
        </div>

        {/* Top */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex flex-col items-center justify-center gap-5">
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-5xl lg:text-7xl mb-4 text-center">Subhajit Chatterjee</h1>
            <p className="text-3xl text-zinc-500">Web Developer</p>{" "}
          </div>

          <a
            href={Resume}
            download="resume.pdf"
            className="text-zinc-500 uppercase text-base font-bold px-10 py-3 flex items-center justify-center gap-2 relative cursor-pointer border-2 rounded-full transition-all duration-300 overflow-hidden hover:scale-95 before:text-transparent before:absolute before:left-0 before:top-0 hover:before:text-white before:bg-black before:h-0 before:w-full before:transition-all before:duration-500 hover:before:h-full before:content-['Download_'] before:flex before:items-center before:justify-center before:ease-in-out"
          >
            RESUME
            <PiDownloadSimple size={25} />
          </a>
          <div className="grid grid-cols-3 gap-4 text-zinc-500">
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
            <a
              href="#contact"
              className="flex items-center justify-center p-2 border-2 rounded-full hover:text-white hover:bg-black hover:scale-95 transition-all duration-300"
            >
              <MdOutlineEmail size={25} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
