import { FaLaptopCode, FaServer, FaDatabase } from "react-icons/fa";

const services = [
  {
    title: "API Integration",
    description:
      "Connect your frontend to external APIs like payment gateways, social logins, or third-party data sources seamlessly.",
    icon: <FaLaptopCode size={28} />,
  },
  {
    title: "Responsive UI Development",
    description:
      "Design and implement fully responsive interfaces that adapt perfectly across devices using React, HTML, CSS, and JavaScript.",
    icon: <FaServer size={28} />,
  },
  {
    title: "Database Management & CRUD",
    description:
      "Set up and manage databases (MongoDB), implementing Create, Read, Update, and Delete functionality for web applications.",
    icon: <FaDatabase size={28} />,
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-[#F0F1F3] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Title & Intro */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            My Services
          </h2>
          <p className="text-[#87909D] text-base md:text-lg max-w-md mx-auto md:mx-0">
            I specialize in concrete, specific tasks that help bring your ideas to life. Here are some of the things I can do for you:
          </p>
        </div>

        {/* Right Side - Service Cards */}
        <div className="flex flex-col space-y-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="w-full bg-white rounded-lg shadow-md flex flex-col p-6 transition-transform hover:shadow-xl hover:border-l-4 hover:border-[#A53DFF]"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-[#EDD8FF] rounded-md mr-4 text-[#A53DFF]">
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-black">{service.title}</h3>
              </div>
              <p className="text-sm text-[#87909D] break-words">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
