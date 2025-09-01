import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";   // 👈 navigation ke liye

import { Autoplay, FreeMode, Pagination, Navigation } from "swiper";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import Course_Card from "./Course_Card";

function Course_Slider({ Courses }) {
  return (
    <>
      {Courses?.length ? (
        <Swiper
          spaceBetween={30}
          loop={true}
          freeMode={true}
          autoplay={true}
          pagination={{ clickable: true }}
          navigation={true}   // 👈 arrow buttons enable
          modules={[FreeMode, Pagination, Navigation]}
          breakpoints={{
            640: { slidesPerView: 1 },   // mobile
            768: { slidesPerView: 2 },   // tablet
            1024: { slidesPerView: 3 },  // desktop
          }}
          className="max-h-[30rem]"
        >
          {Courses.map((course, i) => (
            <SwiperSlide key={i}>
              <Course_Card course={course} Height={"h-[250px]"} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-xl text-richblack-5">No Course Found</p>
      )}
    </>
  );
}

export default Course_Slider;
