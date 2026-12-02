import React from "react";

function NewSkill(props) {
  const name = props.skill.name;
  const level = props.skill.level;
  return (
    <div className="flex gap-4 flex-col lg:flex-row w-full">
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="skillName">Skill Name:</label>
        <input
          type="text"
          id="skillName"
          value={name}
          className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
          placeholder="skill name"
        />
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="level">level: </label>
        <input
          type="number"
          className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
          max={100}
          min={0}
          value={level}
          id="level"
          placeholder="level"
        />
      </div>
    </div>
  );
}

export default NewSkill;
