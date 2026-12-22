'use client';
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HotelTajMenu = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  // Hardcoded menu image paths
  const menuPages = [
    "/Assets/Menus/hotel_Taj_Menu-01.jpg",
    "/Assets/Menus/hotel_Taj_Menu-02.jpg",
    "/Assets/Menus/hotel_Taj_Menu-03.jpg",
    "/Assets/Menus/hotel_Taj_Menu-04.jpg",
    "/Assets/Menus/hotel_Taj_Menu-05.jpg",
    "/Assets/Menus/hotel_Taj_Menu-06.jpg",
    "/Assets/Menus/hotel_Taj_Menu-07.jpg",
    "/Assets/Menus/hotel_Taj_Menu-08.jpg",
    "/Assets/Menus/hotel_Taj_Menu-09.jpg",
    "/Assets/Menus/hotel_Taj_Menu-010.jpg",
    "/Assets/Menus/hotel_Taj_Menu-011.jpg",
  ];

  return (
    <div className="w-screen h-screen bg-black flex justify-center items-center">
      <div className="absolute top-11 left-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-xl border-2 border-[#d2a260] bg-[#121414]/95 px-4 py-3 text-center text-sm text-white shadow-xl sm:text-base">
        An additional packaging charge of <strong className="text-lg text-[#d2a260]">10%</strong> applies to all parcel and takeaway orders. Thank you for your understanding!
      </div>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={30}
        slidesPerView={1}
        className="w-full h-full max-w-5xl"
      >
        {menuPages.map((src, index) => (
          <SwiperSlide key={index} className="flex justify-center items-center">
            <img
              src={src}
              alt={`Hotel Taj Menu Page ${index + 1}`}
              className="w-full h-full object-contain rounded-xl shadow-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HotelTajMenu;
