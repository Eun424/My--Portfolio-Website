import { Typewriter } from "react-simple-typewriter";
import myImage from "../assets/images/myImage.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#A53DFF]/40 via-pink-100 to-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 md:px-12 py-16">
        
        {/* Left Side - Text */}
        <div className="text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-[#333333] mb-6">
            <Typewriter
              words={["Hello, I'm Eunice Asamoah"]}
              loop={false} // 👈 types only once
              cursor
              cursorStyle="|"
              typeSpeed={80}
            />
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I'm a Fullstack Developer passionate about building immersive and 
            beautiful web applications through carefully crafted code and 
            user-centric design. With a strong focus on creating seamless 
            digital experiences, I bring ideas to life with clean, efficient, 
            and scalable solutions.
          </p>

          <a
            href="#contact"
            className="px-5 py-2 bg-[#A53DFF] text-white text-sm font-medium rounded-md hover:bg-[#5A189A]  transition"
          >
            Say Hello
          </a>
        </div>

        {/* Right Side - Image */}
        <div className="flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <img
              src={myImage}
              alt="Eunice Asamoah"
              className="w-full max-w-md object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
