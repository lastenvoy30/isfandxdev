import Css from "./Svg/Css"
import ExpressJs from "./Svg/ExpressJs";
import Figma from "./Svg/Figma";
import Github from "./Svg/Github";
import JavaScript from "./Svg/Javascript";
import MongoDB from "./Svg/MongoDB";
import NextJs from "./Svg/Nextjs";
import NodeJs from "./Svg/Nodejs";
import Prisma from "./Svg/Prisma";
import ReactIcon from "./Svg/ReactIcon";
import TailwindCss from "./Svg/Tailwind";
import TypeScript from "./Svg/Typescript";
import Vercel from "./Svg/Vercel";
import Git from "./Svg/Git";
import Gemini from "./Svg/Gemini"

import SkillTab from "./ui/Skill";

const skills = [
  { name: "Css", icon: <Css /> , link: "https://www.w3schools.com/css/" },
  { name: "Next.js", icon: <NextJs />, link: "https://nextjs.org" },
  { name: "React", icon: <ReactIcon />, link: "https://react.dev" },
  { name: "Express", icon: <ExpressJs />, link: "https://expressjs.com" },
  { name: "Gemini", icon: <Gemini />, link: "https://gemini.google.com/" },
  { name: "Tailwind", icon: <TailwindCss />, link: "https://tailwindcss.com" },
  { name: "Figma", icon: <Figma />, link: "https://figma.com" },
  { name: "Git", icon: <Git />, link: "https://git.com" },
  { name: "GitHub", icon: <Github />, link: "https://github.com" },
  { name: "JavaScript", icon: <JavaScript />, link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "MongoDB", icon: <MongoDB />, link: "https://mongodb.com" },
  { name: "Node.js", icon: <NodeJs />, link: "https://nodejs.org" },
  { name: "Prisma", icon: <Prisma />, link: "https://prisma.io" },
  { name: "TypeScript", icon: <TypeScript />, link: "https://typescriptlang.org" },
  { name: "Vercel", icon: <Vercel />, link: "https://vercel.com" },
];

export default function Technologies() {
  return (
    <section className="flex justify-center px-6 md:px-12 py-12">

      <div className="max-w-2xl w-full mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-[#666] mb-6 font-satoshi">
          Skills & Technologies
        </h2>

        {/* Skills Grid */}
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, index) => (
            <SkillTab
              key={index}
              href={skill.link}
              icon={skill.icon}
              label={skill.name}
            />
          ))}

        </div>

      </div>
    </section>
  );
}