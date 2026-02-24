import ExpressJs from "./Svg/ExpressJs";
import Figma from "./Svg/Figma";
import Github from "./Svg/Github";
import JavaScript from "./Svg/Javascript";
import MongoDB from "./Svg/MongoDB";
import NextJs from "./Svg/Nextjs";
import NodeJs from "./Svg/Nodejs";
import ReactIcon from "./Svg/ReactIcon";
import TailwindCss from "./Svg/Tailwind";
import TypeScript from "./Svg/Typescript";
import Vercel from "./Svg/Vercel";
import SkillTab from "./ui/Skill";
import Git from "./Svg/Git"
import Css from "./Svg/Css"
import Gemini from "./Svg/Gemini"

export default function Technologies() {
  return (
    <div className="
      flex flex-col md:flex-row
      items-center md:items-center
      gap-8 md:gap-12
      px-6 md:px-12 py-6
      justify-center
    ">
      <div className="flex flex-col items-start md:items-start">
        <span className="font-satoshi font-bold text-[#666] text-2xl text-center md:text-left">
          Skills
        </span>

        <div className="flex flex-wrap justify-start gap-3 max-w-lg md:max-w-xl mt-4">
          
          <SkillTab href="https://www.w3schools.com/css/default.asp" icon={<Css />} label="Css" />
          <SkillTab href="https://nextjs.org" icon={<NextJs />} label="Next.js" />
          <SkillTab href="https://react.dev" icon={<ReactIcon />} label="React.js" />
          <SkillTab href="https://expressjs.com" icon={<ExpressJs />} label="Express.js" />
          <SkillTab href="https://tailwindcss.com" icon={<TailwindCss />} label="Tailwind CSS" />
          <SkillTab href="https://gemini.google.com/" icon={<Gemini />} label="Gemini" />
          <SkillTab href="https://figma.com" icon={<Figma />} label="Figma" />
          <SkillTab href="https://git-scm.com/" icon={<Git />} label="Git" />
          <SkillTab href="https://github.com" icon={<Github />} label="Github" />
          <SkillTab href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" icon={<JavaScript />} label="JavaScript" />
          <SkillTab href="https://mongodb.com" icon={<MongoDB />} label="MongoDB" />
          <SkillTab href="https://nodejs.org" icon={<NodeJs />} label="Node.js" />
          <SkillTab href="https://typescriptlang.org" icon={<TypeScript />} label="TypeScript" />
          <SkillTab href="https://vercel.com" icon={<Vercel />} label="Vercel" />
        </div>
      </div>
    </div>
  );
}