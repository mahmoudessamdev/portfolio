"use client";
import { useState } from "react";
import NavBar from "./components/NavBar";
import AdminHero from "./components/AdminHero";
import AdminAbout from "./components/AdminAbout";
import AdminSkills from "./components/AdminSkills";
import AdminProjects from "./components/AdminProjects";
import AdminContact from "./components/AdminContact";
function Admin() {
  
  const [section, setSection] = useState("home");
  function navigation(section) {
    setSection(section);
  }
  function loadComponent() {
    switch (section) {
      case "home":
        return <AdminHero />;
      case "about":
        return <AdminAbout />;
      case "contact":
        return <AdminContact />;
      case "skills":
        return <AdminSkills />;
      case "projects":
        return <AdminProjects />;
      default:
        return <AdminHero />;
    }
  }
  return (
    <div className="min-h-screen flex flex-col lg:flex-row   bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <NavBar navigation={navigation} />
      {loadComponent()}
    </div>
  );
}

export default Admin;
