import ExpressJs from "./Svg/ExpressJs";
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
import Git from "./Svg/Git";
import Aws from "./Svg/Aws";
import Postman from "./Svg/Postman";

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

          <SkillTab
            href="https://isocpp.org"
            icon={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" width={20} height={20} alt="C++" />}
            label="C++"
          />
          <SkillTab
            href="https://www.python.org"
            icon={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width={20} height={20} alt="Python" />}
            label="Python"
          />
          <SkillTab href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" icon={<JavaScript />} label="JavaScript" />
          <SkillTab href="https://typescriptlang.org" icon={<TypeScript />} label="TypeScript" />
          <SkillTab href="https://react.dev" icon={<ReactIcon />} label="React.js" />
          <SkillTab href="https://nextjs.org" icon={<NextJs />} label="Next.js" />
          <SkillTab href="https://tailwindcss.com" icon={<TailwindCss />} label="Tailwind CSS" />
          <SkillTab href="https://nodejs.org" icon={<NodeJs />} label="Node.js" />
          <SkillTab href="https://expressjs.com" icon={<ExpressJs />} label="Express.js" />
          <SkillTab
            href="https://fastapi.tiangolo.com"
            icon={<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" width={20} height={20} alt="FastAPI" />}
            label="FastAPI"
          />
          <SkillTab href="https://mongodb.com" icon={<MongoDB />} label="MongoDB" />
          <SkillTab
            href="https://scikit-learn.org"
            icon={<img src="https://cdn.simpleicons.org/scikitlearn/F7931E" width={20} height={20} alt="scikit-learn" />}
            label="scikit-learn"
          />
          <SkillTab
            href="https://www.ibm.com/quantum/qiskit"
            icon={<img src="https://cdn.simpleicons.org/qiskit/6929C4" width={20} height={20} alt="Qiskit" />}
            label="Qiskit"
          />
          <SkillTab href="https://aws.amazon.com" icon={<Aws />} label="AWS" />
          <SkillTab href="https://git-scm.com/" icon={<Git />} label="Git" />
          <SkillTab href="https://github.com" icon={<Github />} label="Github" />
          <SkillTab href="https://postman.com" icon={<Postman />} label="Postman" />
          <SkillTab href="https://vercel.com" icon={<Vercel />} label="Vercel" />
        </div>
      </div>
    </div>
  );
}