import SocialLinks from "./ui/SocialLinks";

function Hero() {
  return (
    <div
      className="
        flex flex-col md:flex-row
        items-start md:items-start
        gap-8 md:gap-12
        justify-center
        px-6 md:px-12
        py-6 text-white
      "
    >
      <div className="max-w-lg md:max-w-xl text-start md:text-left">
        <h2
          className="
    text-4xl md:text-5xl
    font-playfair
    font-bold
    text-[#006EC9]
    tracking-tight
  "
        >
          Mirza Isfand
        </h2>

        <p className="text-black text-md md:text-lg font-bold mt-4">
          Full Stack Developer
        </p>

        <p className="text-sm md:text-sm text-[#666] mt-4 leading-5 text-justify">
          Hi there, I'm Isfand, a BCA student who loves building things on the
          web. I build{" "}
          <b style={{ color: "#000" }}>full-stack applications</b> and have
          worked on projects in{" "}
          <b style={{ color: "#000" }}>cloud security</b>, machine learning and
          quantum computing, placing in several hackathons along the way,
          including 2nd at AAROH, IIIT Delhi. I'm currently looking for a{" "}
          <b style={{ color: "#000" }}>software development internship</b>.
        </p>

        <SocialLinks />
      </div>
    </div>
  );
}

export default Hero;