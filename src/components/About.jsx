import myImage from "../assets/images/myImage.png";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const About = () => {
  return (
    <section
    id="about"
    className="relative max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Left - Image with icons */}
      <div className="flex justify-center relative">
        <div className="bg-[#F0F1F3] rounded-lg p-4 relative">
          <img
            src={myImage}
            alt="Eunice Asamoah"
            className="w-full max-w-sm rounded-lg"
          />
          {/* Social Icons */}
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-4 bg-[#F0F1F3] rounded-lg px-4 py-2 shadow-md">
            <a
              href="https://github.com/Eun424"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="w-6 h-6 text-[#A53DFF] hover:text-[#5A189A] transition" />
            </a>
            <a
              href="https://www.linkedin.com/in/eunice-asamoah-282198247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="w-6 h-6 text-[#A53DFF] hover:text-[#5A189A] transition" />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="w-6 h-6 text-[#A53DFF] hover:text-[#5A189A] transition" />
            </a>
          </div>
        </div>
      </div>

      {/* Right - Text */}
      <div className="text-left flex-1">
        <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-6">
          About Me
        </h2>

        <p className="text-[#87909D] mb-6">
          Hello! I'm <span className="font-semibold">Eunice Asamoah</span>, a
          passionate <span className="text-[#A53DFF]">Fullstack Developer</span>{" "}
          currently training at{" "}
          <span className="font-medium">Developers in Vogue</span>. I specialize
          in building responsive and user-friendly web applications that solve
          real-world problems with clean, scalable code. My main tools include{" "}
          <span className="font-semibold">React, Node.js, and MongoDB</span>,
          and I enjoy working across the full stack to create seamless digital
          experiences from frontend to backend. I love taking on challenging
          projects, continuously learning new technologies, and improving my
          skills. Collaboration is important to me; I thrive in team
          environments, contribute to shared goals, and enjoy mentoring others.
          Outside of coding, I explore tech communities, contribute to
          open-source projects, and stay up-to-date with industry trends. My
          ultimate goal is to create impactful applications that provide great
          user experiences and leave a positive mark in the digital world.
        </p>

        <a
          href="#projects"
          className="px-5 py-2 bg-[#A53DFF] text-white text-sm font-medium rounded-md hover:bg-[#5A189A] transition"
        >
          View My Projects
        </a>
      </div>
    </section>
  );
};

export default About;
