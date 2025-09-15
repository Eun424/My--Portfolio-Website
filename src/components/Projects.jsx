import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Import your project images
import EduTechImg from "../assets/images/Edu-Tech.png";
import ToDoAppImg from "../assets/images/To-Do-App.png";
import CruzBlogImg from "../assets/images/Cruz-Blog.png";

const projects = [
  {
    title: "Static Website",
    description:
      "A fully responsive static website built using HTML and CSS, showcasing clean layouts and user-friendly design.",
    image: EduTechImg,
    github: "https://github.com/Eun424/Eduford.Int.git",
    live: "https://eduford-world.netlify.app",
  },
  {
    title: "To-do App",
    description:
      "A collaborative To-do application built with HTML and JavaScript, allowing users to manage tasks efficiently.",
    image: ToDoAppImg,
    github: "https://github.com/Eun424/git_realistic-do-list.git",
    live: "https://list-ori.netlify.app/",
  },
  {
    title: "Cruz Blog",
    description:
      "A blog platform where users can add, read, and favorite their stories, built with HTML, CSS, and JavaScript.",
    image: CruzBlogImg,
    github: "https://github.com/yourusername/cruz-blog",
    live: "http://thecruzblog.netlify.app",
  },
];

const MyProjects = () => {
  const [visibleProjects, setVisibleProjects] = useState(3);

  const handleViewMore = () => {
    setVisibleProjects((prev) => prev + 3);
  };

  return (
    <section id="projects" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-10 text-center">
          My Projects
        </h2>

        {/* Projects Container */}
        <div className="flex space-x-3 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:gap-6 md:space-x-0">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <div
              key={index}
              className="max-w-[220px] md:max-w-full bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform hover:scale-105 flex-shrink-0"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-28 md:h-32 object-cover"
              />

              {/* Project Content */}
              <div className="p-3 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-black mb-1 break-words">
                  {project.title}
                </h3>
                <p className="text-xs text-[#87909D] mb-2 flex-1 break-words">
                  {project.description}
                </p>

                {/* Buttons with purple border and purple text */}
                <div className="flex space-x-2 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-2 py-1 border-2 border-[#A53DFF] text-[#A53DFF] rounded-md hover:bg-[#A53DFF] hover:text-white transition text-xs"
                  >
                    <FaGithub className="mr-1" /> GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-2 py-1 border-2 border-[#A53DFF] text-[#A53DFF] rounded-md hover:bg-[#A53DFF] hover:text-white transition text-xs"
                  >
                    <FaExternalLinkAlt className="mr-1" /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button for Desktop */}
        {visibleProjects < projects.length && (
          <div className="text-center mt-6 hidden md:block">
            <button
              onClick={handleViewMore}
              className="px-6 py-2 border-2 border-[#A53DFF] text-[#A53DFF] rounded-md hover:bg-[#A53DFF] hover:text-white transition text-sm"
            >
              View More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyProjects;
