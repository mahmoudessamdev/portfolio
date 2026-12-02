import React from "react";

function AdminAbout() {
  return (
    <main className="p-6 flex flex-col gap-6 flex-auto">
      <h1 className="text-3xl font-semibold ">Admin About</h1>
      <section>
        <div className="flex flex-col  gap-4 w-full">
          <label htmlFor="about">About Me: </label>
          <textarea
            name=""
            className="resize-none border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
            id="about"
            rows="10"
            placeholder="about me"
          ></textarea>
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Education</h2>
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="education">Degree Name: </label>
          <input
            type="text"
            id="education"
            className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
            placeholder="education"
          />
        </div>
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="university">University Name: </label>
          <input
            type="text"
            id="university"
            className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
            placeholder="university"
            />
        </div>
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="start">Start Date: </label>
            <input
              type="text"
              id="start"
              className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
              placeholder="start date"
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="end">End Date: </label>
            <input
              type="text"
              id="end"
              className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
              placeholder="start date"
            />
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="education">Title </label>
          <input
            type="text"
            id="education"
            className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
            placeholder="education"
          />
        </div>
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="university">Company Name: </label>
          <input
            type="text"
            id="university"
            className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
            placeholder="university"
            />
        </div>
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="start">Start Date: </label>
            <input
              type="text"
              id="start"
              className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
              placeholder="start date"
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="end">End Date: </label>
            <input
              type="text"
              id="end"
              className=" border-gray-600 border-solid border rounded-lg p-4 text-lg text-white"
              placeholder="start date"
            />
          </div>
        </div>
      </section>
      
    </main>
  );
}

export default AdminAbout;
