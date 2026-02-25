import EduTab from "./ui/Edu";

export default function Technologies() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 px-6 md:px-12 py-6 justify-center">
      
      <div className="flex flex-col items-start font-satoshi text-[#666] max-w-lg md:max-w-xl w-full">
        <h2 className="font-satoshi font-bold text-2xl text-center md:text-left mb-4">
          Education
        </h2>
        
        <EduTab
          title="Maharaja Surajmal Institute of Technology"
          subtitle="Bachelors in Computer Applications"
          year="2025-2028"
          description="Actively involved in campus organizations including NSS, Google Developer Group, and Geek Room as a member. Participated in various technical and community-focused initiatives, with major involvement in web development projects. Contributed to collaborative tasks and team activities, gaining practical experience while developing communication, coordination, and problem-solving skills through active participation in student-led programs."
          coursework={[
            "DSA",
            "OOP",
            "Development",
            "Computer Architecture",
          ]}
        />
      </div>

    </div>
  );
}