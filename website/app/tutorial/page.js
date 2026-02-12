"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const TutorialCard = ({ tutorial, imageUrl }) => {
  return (
    <div className="bg-white rounded-lg border border-[#F1F1F3] overflow-hidden w-[1280px] h-auto relative p-6">
      {/* Header: Title + Button */}
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-[20px] font-semibold text-[#262626]">
          {tutorial.title}
        </h2>

        <Link href={`/tutorial/${tutorial._id}`}>
          <button className="px-5 py-2 bg-green-600 text-white font-medium text-sm rounded-lg shadow hover:bg-green-700 transition-colors duration-200">
            View Course
          </button>
        </Link>



      </div>

      {/* Description */}
      <p className="text-[#585859] text-base mb-4">
        {tutorial.description}
      </p>

      {/* Duration & Level */}
      <div className="flex gap-2 mb-4">
        <div className="px-3 py-1 bg-white border border-[#F1F1F3] rounded-md text-[#585859]">
          {tutorial.duration} Weeks
        </div>
        <div className="px-3 py-1 bg-white border border-[#F1F1F3] rounded-md text-[#585859]">
          {tutorial.level}
        </div>
      </div>

      {/* Images */}
      <div className="flex gap-4 mb-4">
        <img
          src={imageUrl[0]}
          alt={tutorial.title}
          className="w-[387px] h-[326px] object-cover rounded-md"
        />
        <img
          src={imageUrl[1]}
          alt={tutorial.title}
          className="w-[387px] h-[326px] object-cover rounded-md"
        />
        <img
          src={imageUrl[2]}
          alt={tutorial.title}
          className="w-[387px] h-[326px] object-cover rounded-md"
        />
      </div>

      {/* Curriculum */}
      <div className="relative w-full max-w-[1200px] h-[211px] border border-[#F1F1F3] rounded-lg p-4 overflow-hidden mx-auto">
        <h3 className="text-[18px] font-semibold text-[#262626] mb-4">Curriculum</h3>
        <div className="grid grid-cols-5 gap-4">
          {(tutorial.curriculum && tutorial.curriculum.length > 0
            ? tutorial.curriculum
            : [
                { id: "01", title: "Introduction to HTML" },
                { id: "02", title: "Styling with CSS" },
                { id: "03", title: "Introduction to Responsive Design" },
                { id: "04", title: "Design Principles for Web" },
                { id: "05", title: "Building a Basic Website" },
              ]
          ).map((item, index) => (
            <div key={index} className="flex flex-col items-start gap-1">
              <p className="text-[40px] font-extrabold text-[#262626]">{item.id}</p>
              <p className="text-[16px] font-medium text-[#333333]">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function TutorialsPage() {
  const [tutorials, setTutorials] = useState([]);

  // Dummy images array
  const dummyImages = [
  [
    "https://picsum.photos/id/1015/387/326", // landscape
    "https://picsum.photos/id/1016/387/326",
    "https://picsum.photos/id/1018/387/326",
  ],
  [
    "https://picsum.photos/id/1020/387/326",
    "https://picsum.photos/id/1024/387/326",
    "https://picsum.photos/id/1027/387/326",
  ],
  [
    "https://picsum.photos/id/1035/387/326",
    "https://picsum.photos/id/1037/387/326",
    "https://picsum.photos/id/1040/387/326",
  ],
];

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/tutorials", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setTutorials(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F8] flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-[1400px] rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-semibold text-gray-900 mb-4">
          Online Courses on Design and Development
        </h1>
        <p className="text-gray-600 text-base">
          Welcome to our online course page, where you can enhance your skills in design and
          development. Choose from our carefully curated selection of 10 courses designed to
          provide you with comprehensive knowledge and practical experience. Explore the courses
          below and find the perfect fit for your learning journey.
        </p>
      </div>

      <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
        <div className="flex flex-col gap-12">
          {tutorials.map((tutorial, index) => (
            <TutorialCard
              key={tutorial._id}
              tutorial={tutorial}
              imageUrl={dummyImages[index % dummyImages.length]}
              className="w-[287px] h-[226px] object-cover rounded-md flex-shrink-0"
            />
          ))}
        </div>
      </div>

    </div>
  );
}
