"use client"
import Image from "next/image";
import Carousel from "../carousel-component/Carousel";
import { useState } from "react";

export default function Home() {
  const [autoscroll, setAutoscroll] = useState(true);
  const images = [
    '/images/image1.png',
    '/images/image2.png',
    '/images/image3.png',
    '/images/image4.png',
  ];
  return (
    <div>

      <h1 className="text-4xl font-bold text-center m-20 mb-5">Image Carousel Demo </h1>

      <div className="flex align-middle items-center mb-1 ml-95">
        <span className="mr-2 text-gray-700 font-semibold">{'Auto scroll: ' + (autoscroll ? 'On' : 'Off')}</span>
        <button
          onClick={() => setAutoscroll(!autoscroll)}
          className={`flex items-center h-8 w-16 rounded-full cursor-pointer border-1 transition 
                    ${autoscroll ? 'bg-green-500' : 'bg-gray-400'}`}
        >
          <span
            className={`transform bg-white h-8 w-8 rounded-full border-1
                      transition duration-300 ease-in-out 
                        ${autoscroll ? 'translate-x-8' : 'translate-x-0'}`}
          />
        </button>
      </div>
      <Carousel autoScroll={autoscroll} images={images} />
    </div>
  );
}
