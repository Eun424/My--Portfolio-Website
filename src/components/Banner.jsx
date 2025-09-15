import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-scroll"; // optional if using react-scroll for smooth scrolling

const Banner = () => {
  return (
    <section className="bg-[#132238] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
          Do you have a Project Idea?
        </h2>
        <p className="text-xl md:text-2xl text-white mb-6">
          Let's discuss your project!
        </p>

        {/* Call-to-action Button */}
        <Link
          to="contact" // make sure your contact section has id="contact"
          smooth={true} // optional smooth scroll
          className="inline-flex items-center px-6 py-3 bg-[#A53DFF] text-white rounded-md text-lg font-semibold hover:bg-[#5A189A] transition cursor-pointer"
        >
          Let's Work Together <FaArrowRight className="ml-2" />
        </Link>
      </div>
    </section>
  );
};

export default Banner;
