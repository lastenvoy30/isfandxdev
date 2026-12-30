import EduTab from "./ui/Edu";

export default function Education() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 px-6 md:px-12 py-6 justify-center">

      <div className="flex flex-col items-start font-satoshi text-[#666] max-w-lg md:max-w-xl w-full">
        <h2 className="font-satoshi font-bold text-2xl text-center md:text-left mb-4">
          Education
        </h2>

        <EduTab
          title="Maharaja Surajmal Institute"
          subtitle="Bachelor of Computer Applications | CGPA 9.19 / 10"
          year="2025-2028"
          description="Member of the Google Developer Groups Web Development Team, NSS and Geek Room. Placed 2nd at the AAROH Hackathon (IIIT Delhi), Top 10 at Hacktivate 2.0, and 2nd at the internal Smart India Hackathon round, building full-stack projects across web, cloud security and quantum computing."
          coursework={[
            "DSA",
            "OOP",
            "DBMS",
            "Web Technologies",
            "Operating Systems",
            "Computer Networks",
          ]}
        />
      </div>

    </div>
  );
}