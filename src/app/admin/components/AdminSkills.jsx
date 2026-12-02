"use client";
import { useState, useEffect } from "react";
import NewSkill from "./subcomponents/NewSkill";
const Skills = [
  {id:0, name: "HTML5", level: 95 },
];
function AdminSkills() {
  const [addNewSkill, setAddNewSkill] = useState(false);
  useEffect(() => {
    if (addNewSkill) {
      document.getElementById("Skills-section").append(<NewSkill />);
    }
    return () => {
      setAddNewSkill(false);
    };
  }, [addNewSkill]);
  const handleAddNewSkill = () => {
    setAddNewSkill(!addNewSkill);
  };
  return (
    <main className="p-6 flex flex-col gap-6 flex-auto">
      <h1 className="text-3xl font-bold">Admin Skills</h1>
      <section id="Skills-section">
        <h2>Technical Skills</h2>
        {Skills.map((skill , i) => {
          return <div className="" key={i}><NewSkill skill={skill} /></div>;
        })}
      </section>
      <button
        className="text-lg bg-blue-700 px-4 py-2 rounded-2xl"
        onClick={handleAddNewSkill}
      >
        Add Skill
      </button>
    </main>
  );
}

export default AdminSkills;
