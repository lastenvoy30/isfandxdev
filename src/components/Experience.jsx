import ExpressJs from "./Svg/ExpressJs";
import MongoDB from "./Svg/MongoDB";
import NodeJs from "./Svg/Nodejs";
import NextJs from "./Svg/Nextjs";
import ReactIcon from "./Svg/ReactIcon";
import TypeScript from "./Svg/Typescript";
import EduTab from "./ui/Edu";

export default function Experience() {
  return (
    <div
      className="
          flex flex-col md:flex-row
          items-center md:items-center
          gap-8 md:gap-12
          px-6 md:px-12 py-6
          justify-center
        "
    >
      <div className="flex flex-col items-start md:items-start font-satoshi text-[#666] max-w-lg md:max-w-xl w-full">
        <span className="font-satoshi font-bold text-2xl text-center md:text-left mb-4">
          Experience
        </span>
        <EduTab
          title="Google Developer Groups"
          subtitle="Member, Web Development Team"
          year="September 2025 - Present"
          coursework={[
            { name: "React.js", icon: <ReactIcon /> },
            { name: "Next.js", icon: <NextJs /> },
            { name: "Typescript", icon: <TypeScript /> },
            { name: "Node.js", icon: <NodeJs /> },
            { name: "Express.js", icon: <ExpressJs /> },
            { name: "MongoDB", icon: <MongoDB /> },
          ]}
          description="Member of the Web Development Team at Google Developer Groups, Maharaja Surajmal Institute. Completed the team's assigned web development tasks, including a React.js to-do app, deployed this portfolio, and finished a GitHub learning challenge. Went on to build full-stack projects with Next.js, TypeScript and the MERN stack, and placed in several hackathons along the way."
        />
      </div>
    </div>
  );
}