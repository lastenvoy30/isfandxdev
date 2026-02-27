import FrameworkIcon from "./ui/Icon";
import ProjectCard from "./ui/Project";
import ReactIcon from "./Svg/ReactIcon";
import TailwindCss from "./Svg/Tailwind";
import Vercel from "./Svg/Vercel";
import JavaScript from "./Svg/Javascript";
import Css from "./Svg/Css";
import Boostrap from './Svg/Bootstrap'

export default function Projects() {
  return (
    <div className="w-full px-6 md:px-12 py-6">
      <div className="w-full flex justify-center">
        <div className="flex flex-col max-w-lg md:max-w-xl w-full">
          <span className="font-satoshi font-bold text-2xl text-left md:text-left mb-4 text-[#666]">
            Projects
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
            <ProjectCard
              title="Portfolio"
              description="A modern personal portfolio website built with React and Tailwind CSS to showcase my experience, projects, and skills for recruiters and HR professionals."
              website="https://isfandxdev.vercel.app/"
              github="https://github.com/lastenvoy30/PortfolioV1"
              frameworks={[
                <FrameworkIcon icon={<ReactIcon />} name="React" />,
                <FrameworkIcon icon={<JavaScript />} name="Javascript" />,
                <FrameworkIcon icon={<Css />} name="Css" />,
                <FrameworkIcon icon={<TailwindCss />} name="TailwindCSS" />,
                <FrameworkIcon icon={<Vercel />} name="Vercel" />,
              ]}
            />

            <ProjectCard
              title="Linkora"
              description="A modern social media posting platform built with React and Bootstrap, enabling users to easily share ideas and content through a clean, responsive interface."
              website=""
              github="https://github.com/lastenvoy30/Linkora"
              frameworks={[
                <FrameworkIcon icon={<ReactIcon />} name="React" />,
                <FrameworkIcon icon={<JavaScript />} name="Javascript" />,
                <FrameworkIcon icon={<Css />} name="Css" />,
                <FrameworkIcon icon={<Boostrap />} name="Bootstrap" />,
                <FrameworkIcon icon={<TailwindCss />} name="TailwindCSS" />,
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}