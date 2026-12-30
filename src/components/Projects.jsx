import FrameworkIcon from "./ui/Icon";
import ProjectCard from "./ui/Project";
import NextJs from "./Svg/Nextjs";
import NodeJs from "./Svg/Nodejs";
import ExpressJs from "./Svg/ExpressJs";
import MongoDB from "./Svg/MongoDB";
import TypeScript from "./Svg/Typescript";
import Aws from "./Svg/Aws";
import TailwindCss from "./Svg/Tailwind";
import Vercel from "./Svg/Vercel";
import Jwt from "./Svg/Jwt";
import ReactIcon from "./Svg/ReactIcon";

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
              title="NavQ"
              description="A maritime fleet optimizer that recommends speed and fuel type per vessel to cut fuel cost and EU ETS carbon tax. Combines an ML fuel predictor with a quantum-inspired genetic algorithm, validated against a Qiskit QAOA solution."
              website="https://navq-green-fleet.vercel.app/"
              github="https://github.com/lastenvoy30/green-fleet"
              frameworks={[
                <FrameworkIcon key="nextjs" icon={<NextJs />} name="Next.js" />,
                <FrameworkIcon
                  key="tailwind"
                  icon={<TailwindCss />}
                  name="TailwindCSS"
                />,
                <FrameworkIcon key="vercel" icon={<Vercel />} name="Vercel" />,
                <FrameworkIcon
                  key="python"
                  icon={
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                      width={24}
                      height={24}
                      alt="Python"
                    />
                  }
                  name="Python"
                />,
                <FrameworkIcon
                  key="fastapi"
                  icon={
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
                      width={24}
                      height={24}
                      alt="FastAPI"
                    />
                  }
                  name="FastAPI"
                />,
                <FrameworkIcon
                  key="qiskit"
                  icon={
                    <img
                      src="https://cdn.simpleicons.org/qiskit/6929C4"
                      width={24}
                      height={24}
                      alt="Qiskit"
                    />
                  }
                  name="Qiskit"
                />,
                <FrameworkIcon
                  key="sklearn"
                  icon={
                    <img
                      src="https://cdn.simpleicons.org/scikitlearn/F7931E"
                      width={24}
                      height={24}
                      alt="scikit-learn"
                    />
                  }
                  name="scikit-learn"
                />,
              ]}
            />

            <ProjectCard
              title="Perimeter"
              description="An AWS cloud security scanner that audits public S3 buckets, open security groups and over-privileged IAM users, grades the account A-F and attaches an AWS CLI fix to every finding. 2nd place, Cybersecurity Track, AAROH Hackathon at IIIT Delhi."
              website=""
              github="https://github.com/lastenvoy30/cloud-scanner"
              frameworks={[
                <FrameworkIcon key="nextjs" icon={<NextJs />} name="Next.js" />,
                <FrameworkIcon key="nodejs" icon={<NodeJs />} name="Nodejs" />,
                <FrameworkIcon
                  key="express"
                  icon={<ExpressJs />}
                  name="Express.js"
                />,
                <FrameworkIcon
                  key="mongodb"
                  icon={<MongoDB />}
                  name="MongoDB"
                />,
                <FrameworkIcon key="aws" icon={<Aws />} name="AWS" />,
                <FrameworkIcon
                  key="tailwind"
                  icon={<TailwindCss />}
                  name="TailwindCSS"
                />,
              ]}
            />
            <ProjectCard
              title="NexHire"
              description="A full-stack job portal where candidates search and apply for jobs and recruiters create and manage listings, with JWT authentication and role-based access control."
              website="https://nexhire-livid.vercel.app/"
              github="https://github.com/lastenvoy30/NexHire"
              frameworks={[
                <FrameworkIcon key="react" icon={<ReactIcon />} name="React" />,
                <FrameworkIcon key="nodejs" icon={<NodeJs />} name="Nodejs" />,
                <FrameworkIcon
                  key="express"
                  icon={<ExpressJs />}
                  name="Express.js"
                />,
                <FrameworkIcon
                  key="mongodb"
                  icon={<MongoDB />}
                  name="MongoDB"
                />,
                <FrameworkIcon
                  key="jwt"
                  icon={<Jwt />}
                  name="Json Web Token"
                />,
                <FrameworkIcon
                  key="tailwind"
                  icon={<TailwindCss />}
                  name="TailwindCSS"
                />,
              ]}
            />
            <ProjectCard
              title="QBIT"
              description="A quantum digital signature threat detection framework built in Qiskit. It detects forgery, impersonation, replay and channel manipulation attacks, with a FastAPI backend and a live Next.js dashboard. Top 10 at Hacktivate 2.0."
              website="https://qbit-threat-detector.vercel.app/"
              github="https://github.com/lastenvoy30/qds"
              frameworks={[
                <FrameworkIcon key="nextjs" icon={<NextJs />} name="Next.js" />,
                <FrameworkIcon
                  key="typescript"
                  icon={<TypeScript />}
                  name="Typescript"
                />,
                <FrameworkIcon
                  key="tailwind"
                  icon={<TailwindCss />}
                  name="TailwindCSS"
                />,
                <FrameworkIcon key="vercel" icon={<Vercel />} name="Vercel" />,
                <FrameworkIcon
                  key="python"
                  icon={
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                      width={24}
                      height={24}
                      alt="Python"
                    />
                  }
                  name="Python"
                />,
                <FrameworkIcon
                  key="fastapi"
                  icon={
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
                      width={24}
                      height={24}
                      alt="FastAPI"
                    />
                  }
                  name="FastAPI"
                />,
                <FrameworkIcon
                  key="qiskit"
                  icon={
                    <img
                      src="https://cdn.simpleicons.org/qiskit/6929C4"
                      width={24}
                      height={24}
                      alt="Qiskit"
                    />
                  }
                  name="Qiskit"
                />,
                <FrameworkIcon
                  key="sklearn"
                  icon={
                    <img
                      src="https://cdn.simpleicons.org/scikitlearn/F7931E"
                      width={24}
                      height={24}
                      alt="scikit-learn"
                    />
                  }
                  name="scikit-learn"
                />,
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
