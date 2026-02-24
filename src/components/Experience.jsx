import ExpressJs from "./Svg/ExpressJs";
import MongoDB from "./Svg/MongoDB";
import NodeJs from "./Svg/Nodejs";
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
          subtitle="Member"
          year="September 2025 - Present"
          coursework={[
            { name: "React.js", icon: <ReactIcon /> },
            { name: "MongoDB", icon: <MongoDB /> },
            { name: "Typescript", icon: <TypeScript /> },
            { name: "Express.js", icon: <ExpressJs /> },
            { name: "Node.js", icon: <NodeJs /> },
          ]}
          description="Active member of the Google Developer Group (GDG) Web Development team, working on projects such as a personal portfolio, and a 30-day GitHub commit challenge. Currently learning the MERN stack and have completed React, while strengthening practical development skills and version control through continuous hands-on work from September to present."
        />
      </div>
    </div>
  );
}