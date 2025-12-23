import React, { useRef } from "react";
import Card from "../Components/Card";
import { Globe } from "../Components/Globe";
import CopyEmailButton from "../Components/CopyEmailButton";
import { FrameWorks } from "../Components/FrameWorks";

const About = () => {
  const grid2container = useRef();
  return (
    <section className="c-space section-spacing">
      <h2>About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5] "
          />
          <div className="z-10">
            <p className="headtext">Hi, I am Soumya Ranjan Nanda</p>
            <p className="subtext">
              Over the past year, I've grown from a coding beginner to building
              full-stack projects using Python, JavaScript, React, and FastAPI.
              I explored Generative AI tools, integrated voice and AI features,
              and deployed real-world applications—gaining hands-on experience
              and a deep understanding of practical software development.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo"></div>
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-4xl text-gray-500">
              Machines LEARNS, I LEAD.
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="DSA"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="Web-Dev"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="GenAI"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="AI-ML"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "30%" }}
              text="GRASP"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "30deg", top: "40%", left: "50%" }}
              image="assets/logos/react.svg"
              containerRef={grid2container}
            />
            {/* <Card
              style={{ rotate: "45deg", top: "10%", left: "70%" }}
              image="assets\logos\Langchain-Icons.svg"
              containerRef={grid2container}
            /> */}
            <Card
              style={{ rotate: "50deg", top: "70%", left: "25%" }}
              image="assets\logos\dotnet-pink.png"
              containerRef={grid2container}
            />
            <Card
              style={{ rotate: "-60deg", top: "15%", left: "10%" }}
              image="assets\logos\csharp-pink.png"
              containerRef={grid2container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%] ">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based in Mars, and open to remote work worldwide.
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%] ">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col justify-center items-center gap-4 size-full">
            <p className="text-center headtext">Want to collaborate ?</p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              I specialize in variety of languages,tools and frameworks that
              allow me to build amazing interactive and scalable applications.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125 ">
            <FrameWorks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
