import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import ReviewsCard from "./ReviewsCard";

const Reviews = ({ rewiewPromise }) => {
  const rewiews = use(rewiewPromise);

  return (
    <div className="py-16 bg-[#F4F7F6]">
      <Swiper
        loop={true}
        centeredSlides={true}
        slidesPerView={"auto"} // auto width slides
        grabCursor={true}
        effect={"coverflow"}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        modules={[Autoplay, EffectCoverflow, Pagination]}
      >
        {rewiews.map((rewiew) => (
          <SwiperSlide
            key={rewiew.id}
            className="flex justify-center"
            style={{ width: "300px" }} // fixed width for each slide
          >
            <ReviewsCard rewiew={rewiew} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
