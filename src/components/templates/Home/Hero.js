"use client";
import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";


// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <section className="py-10">
        <div className="swiper-hero">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
          >
            <SwiperSlide className="h-full w-full">
              <Image
                className="w-full h-auto align-middle invisible hidden lg:visible lg:block"
                width={1100}
                height={230}
                quality={100}
                src={"/images/hero/hero-1.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
              <Image
                className="w-full h-auto align-middle visible block lg:invisible lg:hidden "
                width={500}
                height={500}
                quality={100}
                src={"/images/hero/hero-1-mob.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
            </SwiperSlide>
            <SwiperSlide className="h-full w-full">
              <Image
                className="w-full h-auto align-middle invisible hidden lg:visible lg:block"
                width={1100}
                height={230}
                quality={100}
                src={"/images/hero/hero-2.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
              <Image
                className="w-full h-auto align-middle visible block lg:invisible lg:hidden "
                width={500}
                height={500}
                quality={100}
                src={"/images/hero/hero-2-mob.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
            </SwiperSlide>
            <SwiperSlide className="h-full w-full">
              <Image
                className="w-full h-auto align-middle invisible hidden lg:visible lg:block"
                width={1100}
                height={230}
                quality={100}
                src={"/images/hero/hero-3.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
              <Image
                className="w-full h-auto align-middle visible block lg:invisible lg:hidden "
                width={500}
                height={500}
                quality={100}
                src={"/images/hero/hero-3-mob.webp"}
                alt="Hero Image"
                objectFit="contain"
              />
            </SwiperSlide>
            
          </Swiper>
        </div>
      </section>
    </>
  );
}
