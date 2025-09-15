import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll"; // <- smooth scrolling

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = ["About", "Projects", "Skills", "Services", "Contact"];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 lg:px-0">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-2">
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#A53DFF] text-white font-bold">
            E
          </div>
          <span className="font-bold text-xl text-[#333333]">EUNICE</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-6 text-lg font-medium">
          {links.map((link) => (
            <Link
              key={link}
              to={link.toLowerCase()} // target section id
              smooth={true}           // smooth scrolling
              duration={500}          // scroll duration in ms
              offset={-80}            // adjust for fixed navbar
              className={`px-3 py-2 rounded-md cursor-pointer transition-colors duration-300 ${
                link === "Contact"
                  ? "bg-[#A53DFF] text-white hover:bg-[#5A189A]"
                  : "text-[#333333] hover:bg-[#5A189A] hover:text-white"
              }`}
            >
              {link}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#333333]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E1E2F] text-white flex flex-col gap-2 px-4 py-3">
          {links.map((link) => (
            <Link
              key={link}
              to={link.toLowerCase()}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMobileMenuOpen(false)} // close menu on click
              className="block px-3 py-2 rounded-md cursor-pointer transition-colors duration-300 hover:bg-[#5A189A] hover:text-white"
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
