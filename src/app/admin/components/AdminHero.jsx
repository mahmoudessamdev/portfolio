"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRef } from "react";

function AdminHero() {
  const [isEdit, setIsEdit] = useState(false);
  const imageInputRef = useRef(null);
  const cvInputRef = useRef(null);
  const handleImageUpload = () => {
    imageInputRef.current.click();
  };
  const handleCvUpload = () => {
    cvInputRef.current.click();
  };
  const handleEdit = () => {
    setIsEdit(!isEdit);
  };
  return (
    <div className="p-6 flex flex-col gap-6 flex-auto">
      <h1 className="text-3xl font-bold py-3">Hero section</h1>
      <div className="flex flex-col lg:flex-row gap-6  items-center  lg:items-start ">
        <div className="flex flex-col gap-4">
          <div className="w-[350px] h-[350px] border-4 border-blue-600 rounded-full overflow-hidden ">
            <Image
              src="/developer.jpg"
              alt="profile picture"
              className="w-[350px] h-[350px] object-cover "
              width={400}
              height={400}
            />
          </div>
          <input type="file" name="" id="" hidden accept="image/*" ref={imageInputRef}/>
          <input type="file" name="" id="" hidden ref={cvInputRef}/>
          {isEdit && (
              <>
                <button
                className="px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white"
                onClick={()=>{
                  handleImageUpload()
                }}
              >
                change image
              </button>
              <button
                className="px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white"
                onClick={handleCvUpload}
              >
                Upload New CV
              </button>
              </>
            )}
        </div>
        <div className="flex flex-col gap-4 flex-auto w-full">
          <div className="flex-1 flex flex-col gap-4">
            <label htmlFor="name">Name: </label>
            <input
              className={`text-lg px-4 py-2 border border-solid border-gray-700 rounded-lg ${
                isEdit
                  ? "text-white cursor-text"
                  : "text-gray-400 cursor-default"
              }`}
              type="text"
              placeholder="name"
              value={"Mahmoud Essam"}
              disabled={!isEdit}
            />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <label htmlFor="major">Title: </label>
            <input
              className={`text-lg px-4 py-2 border border-solid border-gray-700 rounded-lg ${
                isEdit
                  ? "text-white cursor-text"
                  : "text-gray-400 cursor-default"
              }`}
              id="major"
              type="text"
              placeholder="major"
              value={"Front End Developer"}
              disabled={!isEdit}
            />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <label htmlFor="linkedin">LinkedIn </label>
            <input
              className={`text-lg px-4 py-2 border border-solid border-gray-700 rounded-lg ${
                isEdit
                  ? "text-white cursor-text"
                  : "text-gray-400 cursor-default"
              }`}
              id="linkedin"
              type="text"
              placeholder="major"
              value={"https://www.linkedin.com/in/mahmoud-essam-02a1b2242/"}
              disabled={!isEdit}
            />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <label htmlFor="github">GitHub </label>
            <input
              className={`text-lg px-4 py-2 border border-solid border-gray-700 rounded-lg ${
                isEdit
                  ? "text-white cursor-text"
                  : "text-gray-400 cursor-default"
              }`}
              id="github"
              type="text"
              placeholder="major"
              value={"https://github.com/mahmoudessamdev"}
              disabled={!isEdit}
            />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <label htmlFor="summary">summary: </label>
            <textarea
              className={`text-lg px-4 py-2 border border-solid border-gray-700 rounded-lg resize-none ${
                isEdit
                  ? "text-white cursor-text"
                  : "text-gray-400 cursor-default"
              }`}
              name=""
              id="summary"
              rows="10"
              placeholder="about"
              disabled={!isEdit}
            ></textarea>
          </div>
          <div className="flex justify-end gap-4">
            <button
              className={`px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white ${
                isEdit ? "hidden" : ""
              }`}
              onClick={handleEdit}
            >
              Edit{" "}
            </button>
            {isEdit && (
              <button
                className="px-4 py-2 text-xl rounded-lg cursor-pointer bg-blue-600  hover:bg-blue-700 text-white"
                onClick={handleEdit}
              >
                Save
              </button>
            )}
          </div>
        </div>
      </div>
      <div className=""></div>
    </div>
  );
}

export default AdminHero;
