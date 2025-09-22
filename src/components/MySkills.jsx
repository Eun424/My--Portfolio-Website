import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

const MySkills = () => {
  const skills = [
    { title: "HTML5", description: "Building structured, semantic, and accessible web content.", icon: <FaHtml5 size={28} /> },
    { title: "CSS3", description: "Designing responsive, modern, and user-friendly layouts.", icon: <FaCss3Alt size={28} /> },
    { title: "JavaScript", description: "Writing clean, efficient code for dynamic and interactive web apps.", icon: <FaJs size={28} /> },
    { title: "React", description: "Building scalable user interfaces with reusable components.", icon: <FaReact size={28} /> },
    { title: "Node.js", description: "Creating fast, scalable backend services and APIs with JavaScript.", icon: <FaNodeJs size={28} /> },
    { title: "MongoDB", description: "Managing flexible, NoSQL databases for modern web applications.", icon: <SiMongodb size={28} /> },
  ];

  return (
    <section id="skills" className="bg-[#F0F1F3] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Title & Description */}
        <div className="flex flex-col space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            My Skills
          </h2>
          <p className="text-[#697484] text-base leading-relaxed max-w-md">
            As a Fullstack Developer, I bring both design and functionality together to create impactful digital products. Below are my strongest skills in frontend and backend development, which I use daily to build efficient and scalable applications.
          </p>
        </div>

        {/* Right Side - Skill Cards */}
        <div className="flex space-x-6 overflow-x-auto pb-4 pl-4 pr-8 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-6 md:space-x-0 md:pl-0 md:pr-0">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="min-w-[75%] sm:min-w-[45%] md:min-w-0 bg-white p-6 rounded-lg shadow-md hover:shadow-xl text-center group flex-shrink-0 transform transition-transform duration-700 snap-start"
              style={{
                animation: `slideIn 0.5s ease forwards`,
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Icon Box */}
              <div className="w-16 h-16 flex items-center justify-center bg-[#EDD8FF] rounded-md mb-6 mx-auto transition group-hover:bg-[#A53DFF]">
                <div className="text-[#A53DFF] transition group-hover:text-white">{skill.icon}</div>
              </div>
              <h3 className="text-lg font-semibold text-black mb-3">
                {skill.title}
              </h3>
              <p className="text-[#697484] text-sm leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CSS for slide-in animation */}
      <style>
        {`
          @keyframes slideIn {
            0% { transform: translateX(50px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }

          /* Hide scrollbar */
          .overflow-x-auto::-webkit-scrollbar { display: none; }
          .overflow-x-auto { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>
    </section>
  );
};

export default MySkills;
