"use client";
import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import Link from "next/link";

const TutorialCard = ({ tutorial }) => {
  return (
    <div className="bg-white rounded-lg border border-[#F1F1F3] overflow-hidden w-[550px]">
      {/* Image placeholder */}
      <div className="h-[266px] bg-gray-200">
        <img
          src="https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2Fc7db2e46d8b8d36d090bb1100ba37e4bc1d03977Image.png?alt=media&token=5abce9ba-e9f2-48f4-ace3-eb5fae7ffe51"
          alt={tutorial.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex justify-between mb-2">
          <div className="flex gap-2">
            <div className="px-3 py-1 bg-white border border-[#F1F1F3] rounded-md text-[#4C4C4C] text-sm">
              {Math.ceil(tutorial.duration / 60)} Weeks
            </div>
            <div className="px-3 py-1 bg-white border border-[#F1F1F3] rounded-md text-[#4C4C4C] text-sm">
              {tutorial.level}
            </div>
          </div>
        </div>

        <h3 className="text-[20px] font-semibold text-[#262626] mb-2">{tutorial.title}</h3>
        <p className="text-[#4C4C4C] text-sm">{tutorial.description}</p>

        <div className="mt-4">
          <button className="w-full py-2 bg-[#F7F7F8] border border-[#F1F1F3] rounded-md text-[#262626] font-medium text-sm">
            Get it Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default function HomePage() {
    const [tutorials, setTutorials] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token"); // misal token disimpan di localStorage
    axios
      .get("http://localhost:5000/api/tutorials", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setTutorials(res.data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div className="min-h-screen bg-[#F7F7F8] flex flex-col items-center justify-start pt-[100px] px-4">
      {/* Hero Section */}
      <div className="relative w-full max-w-[941px] h-[265px] mx-auto">
        {/* Card */}
       
           <div className="absolute left-[149px] top-0 w-[643px] h-[78px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-lg">
          {/* Icon */}
          <div className="absolute left-3 top-3 w-12 h-12 bg-[#FFF4E5] rounded-md flex items-center justify-center">
            <img
              src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F85e06386-48e9-41da-b10e-bbe3e57a03ae.png"
              alt="icon"
              className="w-4.5 h-5"
            />
          </div>
          {/* Text */}
          <div className="absolute left-[69px] top-[11px] text-[36px] font-semibold">
            <span className="text-[#34C759]">Unlock</span>
            <span className="text-[#191919]"> Your Creative Potential</span>
          </div>
          {/* Top-left Image */}
          <img
            src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fd2c28071-2117-45ec-b4a7-aadf5589b0eb.png"
            alt="decor"
            className="absolute left-[-24px] top-[-30px] w-[39px] h-[43px]"
          />

        </div>

        {/* Subtitle */}
        <p className="absolute top-[93px] w-full text-center text-[28px] font-medium text-[#262626]">
          Welcome Karang Taruna!
        </p>
        <p className="absolute top-[141px] w-full text-center text-[16px] text-[#262626]">
          Learn from Industry Experts and Enhance Your Skills.
        </p>

        {/* Buttons */}
        <div className="absolute top-[216px] left-[324px] flex space-x-3">
          <Link href="/tutorial">
            <button className="w-[154px] h-[49px] bg-[#34C759] text-white font-semibold rounded-md">
              Explore Courses
            </button>
          </Link>
          
          <button className="w-[127px] h-[49px] bg-white border border-[#F1F1F3] text-[#262626] font-medium rounded-md">
            View Pricing
          </button>
        </div>
      </div>

      {/* Banner Section */}
      <div className="relative w-full max-w-[1279px] h-[116px] mx-auto mt-6">
        <div className="relative w-[1248px] h-[116px] mt-6 align-center">
        <div className="absolute inset-0 bg-[#FCFCFC] border border-[#F1F1F3] rounded-lg align-center"></div>

        {/* Images Positioned */}
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fedd2dfe5-ec02-4ebd-b6c2-6cb1dcb16393.png"
          alt="img1"
          className="absolute left-[84px] top-[45px] w-[56px] h-[25px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff0e4c697-8687-4395-9acf-9d5e72a42a1c.png"
          alt="img2"
          className="absolute left-[200px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F62ed00a5-a92e-4202-91d0-9d708235bf1f.png"
          alt="img3"
          className="absolute left-[247px] top-[44px] w-[82px] h-[25px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fc0832713-1999-451e-a744-08cef3e1d6d9.png"
          alt="img4"
          className="absolute left-[376px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fa9368066-b1cc-4528-8959-eba604e2850d.png"
          alt="img5"
          className="absolute left-[435px] top-[52px] w-[57px] h-[13px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fc0873d66-362c-4ba1-b929-5b84b0a55ab8.png"
          alt="img6"
          className="absolute left-[552px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F8c313cb5-d0c9-4a6e-9152-634166fa41a2.png"
          alt="img7"
          className="absolute left-[608px] top-[48px] w-[64px] h-[19px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F80302834-feca-4a62-a5da-4a38e96142c0.png"
          alt="img8"
          className="absolute left-[727px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fdc1585f6-a5a2-4f7b-b8da-e6f4141204c8.png"
          alt="img9"
          className="absolute left-[777px] top-[48px] w-[77px] h-[20px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F4f0ff236-3833-40e2-9cc9-38a97ec4a9e2.png"
          alt="img10"
          className="absolute left-[903px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fe50bd8d9-5518-4ff2-89f8-7c8bc1c65199.png"
          alt="img11"
          className="absolute left-[954px] top-[48px] w-[75px] h-[20px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff858bdf8-d9e3-4d8f-9d0a-d66056a0cbea.png"
          alt="img12"
          className="absolute left-[1079px] top-[24px] w-[0px] h-[68px]"
        />
        <img
          src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff8edcbaa-c3a6-4722-8ec8-48293cee43ca.png"
          alt="img13"
          className="absolute left-[1135px] top-[44px] w-[65px] h-[18px]"
        />
      </div>
        {/* Tambahkan image-positioned jika perlu */}
      </div>

      {/* Background Section */}
         <div className="relative w-full max-w-[1280px] h-[649px] mx-auto mt-6 rounded-lg overflow-hidden border-[16px] border-[#F7F7F8]">
        <img
          src="https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2Fbf9787b36bb6966e3a2f0d2ee715a212e840cce4Container.png?alt=media&token=79b6b111-9650-426f-a748-e251ac299d58"
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute left-[609px] top-[294px] w-[62px] h-[62px] bg-white/20 border-[4px] border-white/30 rounded-full flex items-center justify-center">
          <img
            src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff2de275f-f2e7-4d95-80d7-2ab25179a6a6.png"
            alt="icon"
            className="w-[21px] h-[25px]"
          />
        </div>
      </div>

      <div className="w-full max-w-[1279px] mx-auto mt-20 px-4">
        {/* Title */}
        <h2 className="text-[38px] font-semibold text-[#262626]">Benefits</h2>
        <p className="text-[16px] text-[#585859] mt-2">
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et.
            Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
        </p>


        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 mt-8">
            {/* Card 01 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">01</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Flexible Learning Schedule</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Fit your coursework around your existing commitments and obligations.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff8e7c592-44be-447c-beea-84e0cf728252.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>

            {/* Card 02 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">02</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Expert Instruction</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Learn from industry experts who have hands-on experience in design and development.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F1a2f3ec5-4422-4382-8e99-5319b8c45aa0.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>

            {/* Card 03 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">03</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Diverse Course Offerings</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Explore a wide range of design and development courses covering various topics.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F0e78f054-2024-44a6-b33a-0642cfc5026d.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>

            {/* Card 04 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">04</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Updated Curriculum</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Access courses with up-to-date content reflecting the latest trends and industry practices.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ffe6558b1-8dd9-4068-9d83-b069db6bd8e8.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>

            {/* Card 05 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">05</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Practical Projects and Assignments</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Develop a portfolio showcasing your skills and abilities to potential employers.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fff0ace2b-e9e0-41e7-95f4-2ab0e4b51bab.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>

            {/* Card 06 */}
            <div className="bg-white rounded-lg p-6 flex flex-col justify-between h-full">
            <div>
                <span className="text-[60px] font-bold text-[#262626]">06</span>
                <h3 className="text-[20px] font-semibold text-[#333333] mt-4">Interactive Learning Environment</h3>
                <p className="text-[16px] text-[#4C4C4C] mt-2">
                Collaborate with fellow learners, exchanging ideas and feedback to enhance your understanding.
                </p>
            </div>
            <div className="w-[54px] h-[54px] bg-[#FCFCFC] border border-[#F1F1F3] rounded-md flex items-center justify-center self-end mt-4">
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fe00b08d2-0672-4dbc-b6a5-18831b9997d4.png"
                alt="icon"
                className="w-[26px] h-[26px]"
                />
            </div>
            </div>
        </div>
        </div>
          <div className="max-w-[1279px] mx-auto px-4 py-12">

      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-[38px] font-semibold text-[#262626]">Our Courses</h2>
            <p className="text-[#585859] text-base mt-2">
            Pelajari kursus kami yang terstruktur dengan baik untuk meningkatkan skill kamu.
            </p>
        </div>
        <Link href="/tutorial">
            <button className="px-4 py-2 bg-white border border-[#F1F1F3] rounded-md text-[#262626] font-medium text-sm hover:bg-[#F7F7F8]">
            View All
            </button>
        </Link>
        </div>

      {/* Grid */}
      <div className="flex flex-wrap gap-6">
         {tutorials.slice(0, 2).map((tutorial) => (
          <TutorialCard key={tutorial._id} tutorial={tutorial} />
        ))}
      </div>
    </div>

    </div>
  );
}
