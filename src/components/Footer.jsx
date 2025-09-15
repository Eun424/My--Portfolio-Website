import React from "react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-[#132238] text-white py-4">
      {/* Social media icons in one line */}
      <div className="flex justify-center space-x-6 mb-2 text-2xl">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          className="text-[#A53DFF] hover:text-[#5A189A] transition"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://github.com/Eun424"
          target="_blank"
          rel="noreferrer"
          className="text-[#A53DFF] hover:text-[#5A189A] transition"
          aria-label="Twitter"
        >
          <FaTwitter />
        </a>
        <a
          href="https://www.linkedin.com/in/eunice-asamoah-282198247/"
          target="_blank"
          rel="noreferrer"
          className="text-[#A53DFF] hover:text-[#5A189A] transition"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>

      {/* Copyright and developed text */}
      <p className="text-center text-sm">
        &copy; {new Date().getFullYear()} My Website. All rights reserved.{" "}
        <span className="text-[#A53DFF]">Developed</span> By Eunice Asamoah
      </p>
    </footer>
  );
}
