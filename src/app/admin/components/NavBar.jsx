"use client";
import { useState } from "react";
import Link from "next/link";
function NavBar() {
  const [isActive, setIsActive] = useState("home");

  const navStyle = (isActiveValue) => {
    return `bg-blue-600 rounded-xl hover:bg-blue-700 text-center transition-all duration-300 px-4 py-2 hover:scale-110 ${isActive === isActiveValue ? "bg-white text-black font-semibold hover:opacity-80 scale-110 hover:bg-white" : ""}`;
  };

  const handleNavClick = (value) => {
    setIsActive(value);
  };

  return (
    <div className="lg:flex-1/12 flex lg:flex-col p-4 h-lvh lg:max-w-[250px] border-0 border-r-2 gap-4 border-gray-700 border-solid">
      <Link href={"/"} className="text-xl font-bold text-gray-800 dark:text-white">Mahmoud<span className="text-blue-600">Essam</span></Link>
      <ul className="flex flex-col gap-4 text-white">
        <li className={navStyle("home")} value="home" onClick={() => handleNavClick("home")}>Hero</li>
        <li className={navStyle("about")} value="about" onClick={() => handleNavClick("about")}>About</li>
        <li className={navStyle("skills")} value="skills" onClick={() => handleNavClick("skills")}>Skills</li>
        <li className={navStyle("projects")} value="projects" onClick={() => handleNavClick("projects")}>Projects</li>
        <li className={navStyle("contact")} value="contact" onClick={() => handleNavClick("contact")}>Contact</li>
      </ul>
    </div>
  );
}

export default NavBar;