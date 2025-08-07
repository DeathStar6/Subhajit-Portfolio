import C from "../assets/images/c.svg";
import C_plus_plus from "../assets/images/c_plus_plus.svg";
import Java from "../assets/images/java.svg";
import SQL from "../assets/images/sql.svg";
import Python from "../assets/images/python.svg";
import PyTorch from "../assets/images/pytorch.svg";
import Tensorflow from "../assets/images/tensorflow.svg";
import ScikitLearn from "../assets/images/scikit-learn.svg";
import HuggingFace from "../assets/images/huggingface.svg";
import OpenCV from "../assets/images/opencv.svg";
import Pandas from "../assets/images/pandas.svg";
import Numpy from "../assets/images/numpy.svg";
import Open3D from "../assets/images/open3d.png";
import Django from "../assets/images/django.svg";
import Flask from "../assets/images/flask.svg";
import AWS from "../assets/images/aws.svg";
import SageMaker from "../assets/images/sagemaker.svg";
import EC2 from "../assets/images/aws-ec2.svg";
import S3 from "../assets/images/aws-s3.svg";
import MySQL from "../assets/images/mysql.svg";
import MariaDB from "../assets/images/mariadb.svg";
import MongoDB from "../assets/images/mongodb.svg";
import Javascript from "../assets/images/js.svg";
import HTML from "../assets/images/html.svg";
import CSS from "../assets/images/css.svg";
import ReactJS from "../assets/images/react.svg";
import NodeJS from "../assets/images/nodejs.svg";
import ExpressJS from "../assets/images/express.svg";
import Programming from "../assets/images/programming-arrows-svgrepo-com.svg";
import Firebase from "../assets/images/firebase.svg"

// SKILLS
const SKILLS = [
  {
    title: "Languages",
    items: [
      { name: "C++", imgSrc: C_plus_plus },
      { name: "C", imgSrc: C },
      { name: "Javascript", imgSrc: Javascript },
      { name: "SQL", imgSrc: SQL },
      { name: "Python", imgSrc: Python },
    ],
  },
  {
    title: "AI/ML Tools",
    items: [
      { name: "TensorFlow", imgSrc: Tensorflow },
      { name: "OpenCV", imgSrc: OpenCV },
            { name: "Scikit-learn", imgSrc: ScikitLearn },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { name: "HTML", imgSrc: HTML },
      { name: "CSS", imgSrc: CSS },
      { name: "Javascript", imgSrc: Javascript },
      { name: "ReactJS", imgSrc: ReactJS },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "NodeJS", imgSrc: NodeJS },
      { name: "ExpressJS", imgSrc: ExpressJS },
      { name: "Flask", imgSrc: Flask },
      { name: "Django", imgSrc: Django },
    ],
  },
  {
    title: "Cloud and Database",
    items: [
      { name: "AWS", imgSrc: AWS },
      { name: "Firebase", imgSrc: Firebase },
      { name: "MySQL", imgSrc: MySQL },
      { name: "MongoDB", imgSrc: MongoDB },
    ],
  },
  {
    title: "Problem Solving & Algorithm Design",
    items: [
      { name: "Strong ability to analyze problems and implement efficient algorithms", imgSrc: Programming },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="w-full min-h-screen px-0 py-10 lg:px-30 lg:py-30"
    >
      <div className="container mx-auto w-full h-full flex flex-col items-center justify-center gap-10">
        <h1 className="text-2xl lg:text-5xl uppercase">Skills</h1>
        <div className="w-full lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-2 p-2 lg:p-0">
          {SKILLS.map((skill, i) => (
            <div
              key={i}
              className="w-full h-auto bg-gradient-to-b from-zinc-600/10 via-zinc-400/20 to-zinc-600/30 text-zinc-800 p-6 rounded-xl shadow-md shadow-black"
            >
              <div className="h-full w-full">
                <h3 className="text-xl lg:text-2xl font-bold mb-4 tracking-wide">
                  {skill.title}
                </h3>

                <div className="w-full flex flex-col gap-1">
                  <div className="w-full flex gap-2 items-center flex-wrap shrink-1">
                    {skill.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm lg:text-lg text-black rounded-full p-2 mb-1"
                      >
                        <img
                          src={item.imgSrc}
                          alt={item.name}
                          className="w-10 h-10 object-contain"
                        />
                        <span>{item.name}</span>
                      </div>
                    ))}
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

export default Skills;
