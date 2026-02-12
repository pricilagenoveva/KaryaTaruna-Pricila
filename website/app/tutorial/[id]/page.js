"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

export default function TutorialDetail() {
  const params = useParams();
  const id = params.id;

  const [tutorial, setTutorial] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please log in to view this tutorial.");
      return;
    }

    axios
      .get(`http://localhost:5000/api/tutorials/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setTutorial(res.data))
      .catch(() =>
        setError("Tutorial not found or you don't have access.")
      );
  }, [id]);

  if (error) return <div className="p-8 text-red-600 font-semibold">{error}</div>;
  if (!tutorial) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex flex-col items-center gap-8 px-8 py-12 bg-[#F7F7F8]">
      {/* Top Container: Title + Description */}
      <div className="w-full max-w-[1400px] h-[160px] rounded-lg p-6 relative">
        <h1 className="absolute left-14 top-8 text-[38px] font-semibold text-[#262626] justify-content">
          {tutorial.title || "UI/UX Design Course"}
        </h1>
        <p className="absolute left-[739px] top-0 w-[602px] text-[#585859] text-[16px] leading-relaxed text-ccenter">
            {"Welcome to our UI/UX Design course! This comprehensive program will equip you with the knowledge and skills to create exceptional user interfaces (UI) and enhance user experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and usability testing. Below is an overview of the curriculum."}
        </p>
      </div>

      {/* Bottom Container: Image + Overlay + Play Button */}
      <div className="relative w-[1280px] h-[649px] rounded-lg overflow-hidden border border-[#F7F7F8]">
        {/* Background Image */}
        <img
          src="https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2Fc7db2e46d8b8d36d090bb1100ba37e4bc1d03977Container.png?alt=media&token=ba291e6e-0918-4469-a87f-189faddab5ac"
          alt="Tutorial"
          className="w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Floating Play Button */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-4 border-white/30 bg-white/20 flex items-center justify-center">
          <img
            src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F7ffb2a84-6db5-4692-a6e1-7254ec862eac.png"
            alt="play"
            className="w-5 h-6"
          />
        </div>
        
      </div>

      {/* Container untuk semua cards */}
      <div className="w-full max-w-[1400px] flex flex-wrap gap-8 mt-12 justify-center">
        {/* Card 1 */}
        <div className="relative w-[630px] h-[450px] bg-white rounded-lg">
          {/* Large Number */}
          <div className="absolute left-9 top-9 text-[60px] font-bold text-[#262626]" style={{ lineHeight: 0.4 }}>
            01
          </div>
          {/* Title */}
          <div className="absolute left-9 top-[123px] w-[552px] text-[20px] font-semibold text-[#333333] tracking-tight">
            Introduction to UI/UX Design
          </div>
          {/* Lesson Boxes */}
          <div className="absolute left-10 top-[194px] w-[550px] h-[87px] border border-[#F1F1F3] rounded-md p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[378px]">
              Understanding UI/UX Design Principles
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 01
            </div>
          </div>
          <div className="absolute left-10 top-[297px] w-[550px] h-[87px] border border-[#FFD499] rounded-md bg-white shadow-[0_0_0_4px_#FFF4E5] p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[413px]">
              Importance of User-Centered Design
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 02
            </div>
          </div>
         
        </div>

        {/* Card 2 */}
        <div className="relative w-[630px] h-[450px] bg-white rounded-lg">
          <div className="absolute left-9 top-9 text-[60px] font-bold text-[#262626]" style={{ lineHeight: 0.4 }}>
            02
          </div>
          <div className="absolute left-9 top-[123px] w-[552px] text-[20px] font-semibold text-[#333333] tracking-tight">
            Advanced Wireframing Techniques
          </div>
          <div className="absolute left-10 top-[194px] w-[550px] h-[87px] border border-[#F1F1F3] rounded-md p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[378px]">
              Designing Interactive Prototypes
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 01
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative w-[630px] h-[450px] bg-white rounded-lg">
          <div className="absolute left-9 top-9 text-[60px] font-bold text-[#262626]" style={{ lineHeight: 0.4 }}>
            03
          </div>
          <div className="absolute left-9 top-[123px] w-[552px] text-[20px] font-semibold text-[#333333] tracking-tight">
            Usability Testing Essentials
          </div>
          <div className="absolute left-10 top-[194px] w-[550px] h-[87px] border border-[#F1F1F3] rounded-md p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[378px]">
              Conducting Effective User Tests
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 01
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="relative w-[630px] h-[450px] bg-white rounded-lg">
          <div className="absolute left-9 top-9 text-[60px] font-bold text-[#262626]" style={{ lineHeight: 0.4 }}>
            04
          </div>
          <div className="absolute left-9 top-[123px] w-[552px] text-[20px] font-semibold text-[#333333] tracking-tight">
            Mobile UX Design
          </div>
          <div className="absolute left-10 top-[194px] w-[550px] h-[87px] border border-[#F1F1F3] rounded-md p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[378px]">
              Designing for Small Screens
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 01
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div className="relative w-[630px] h-[450px] bg-white rounded-lg">
          <div className="absolute left-9 top-9 text-[60px] font-bold text-[#262626]" style={{ lineHeight: 0.4 }}>
            05
          </div>
          <div className="absolute left-9 top-[123px] w-[552px] text-[20px] font-semibold text-[#333333] tracking-tight">
            Responsive Web Design
          </div>
          <div className="absolute left-10 top-[194px] w-[550px] h-[87px] border border-[#F1F1F3] rounded-md p-4">
            <div className="absolute left-6 top-4 text-[16px] font-medium text-[#333333] w-[378px]">
              Flexbox and Grid Techniques
            </div>
            <div className="absolute left-6 top-10 text-[14px] text-[#585859] w-[378px]">
              Lesson 01
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
