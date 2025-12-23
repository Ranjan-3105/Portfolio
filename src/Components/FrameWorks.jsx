import { OrbitingCircles } from "./OrbittingCircles";

export function FrameWorks() {
  const skills = [
    "auth0",
    "blazor",
    "cplusplus",
    "csharp",
    "css3",
    "dotnet",
    "git",
    "html5",
    "javascript",
    "microsoft",
    "react",
    "tailwindcss",
    "vitejs",
  ];
  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center ">
      <OrbitingCircles iconSize={40}>
        {skills.map((skills,index)=>(<Icon key={index} src={`assets/logos/${skills}.svg`} />))}
      </OrbitingCircles>
      <OrbitingCircles
        iconSize={25}
        radius={100}
        reverse
        speed={2}
      >
        {skills.reverse().map((skills,index)=>(<Icon key={index} src={`assets/logos/${skills}.svg`} />))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({ src }) => (
  <img src={src} className="rounded-sm hover:scale-110 duration-200 " />
);
