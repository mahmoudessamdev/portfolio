"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRef } from "react";

function AdminHero() {
  const [isEdit , setIsEdit] = useState(false);
  const fileInputRef = useRef(null);
  const handleImageUpload = () => {
    fileInputRef.current.click();
  };
  const handleEdit = () => {
    setIsEdit(!isEdit);
  };
  return (
    <div className="p-6 flex flex-col gap-6 flex-auto">
      <h1 className="text-3xl font-bold py-3">Hero section</h1>
      <div className="flex flex-col lg:flex-row gap-6  items-center">
        <div className="w-[350px] h-[350px] border-4 border-blue-600 rounded-full overflow-hidden ">
          <Image
            src="/developer.jpg"
            alt="profile picture"
            className="object-cover "
            width={400}
            height={400}
          />
        </div>
        <div className="flex flex-col gap-4 flex-auto">
          <input type="text" placeholder="name" value={"Mahmoud Essam"} disabled={!isEdit} />
          <input type="text" placeholder="major" value={"Front End Developer"} disabled={!isEdit}/>
          <textarea name="" id=""  rows="10"  placeholder="about" disabled={!isEdit} ></textarea>
          <div className="flex justify-end gap-4">
            
            <button className={`px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white ${isEdit ? "hidden" : ""}`} onClick={handleEdit}>Edit </button>
            {isEdit && (
              <button className="px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white" onClick={handleEdit}>Save</button>
            )}
          </div>
        </div>
      </div>
      <div className=""></div>
    </div>
  );
}

export default AdminHero;
