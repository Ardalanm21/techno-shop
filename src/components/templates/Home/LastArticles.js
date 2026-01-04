"use client";
import SectionTitle from "@/src/components/modules/SectionTitle";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { ClockIcon } from "@heroicons/react/24/outline";
import { ArrowLongLeftIcon, ChevronLeftIcon } from "@heroicons/react/20/solid";

function LastArticles() {
  return (
    <section className="py-20">
      <div className="container mx-auto flex-grow flex-shrink flex-col justify-start items-start h-full w-full">
        <SectionTitle title={"آخرین مقالات سایت"} link={"مشاهده وبلاگ"} />
        {/* ------Articles--------- */}
        <Swiper data-aos="fade-left "
          // slidesPerView={3}

          breakpoints={{
            320: {
              slidesPerView: 1.25,
            },
            640: {
              slidesPerView: 2.25,
            },
            992: {
              slidesPerView: 3.25,
            },
          }}
          spaceBetween={10}
          navigation
          modules={[Navigation]}
          className="swiper-category h-full px-2 pb-4"
        >
          {/* ---------BackDrop------- */}
          <div className="swiper-backdrop-button-prev"></div>
          <div className="swiper-backdrop-button-next"></div>
          {/* ------------------------ */}  
          {Array(4)
            .fill(0)
            .map(() => (
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-3 shadow-lg shadow-black/10 w-full border border-secondary/10 hover:border-primary group transition-all duration-200">
                  <div className="w-full  align-middle overflow-hidden rounded-xl">
                    <Link href={"/"}>
                      <Image
                        src={"/images/articles/article-1.jpg"}
                        width={266}
                        height={150}
                        quality={100}
                        objectFit="contain"
                        className="w-full  group-hover:rotate-2 group-hover:scale-110 transition-all duration-500"
                        alt="Article Image"
                      />
                    </Link>
                  </div>
                  {/* ------Content-------- */}
                  <div className="py-4 px-2 ">
                    <Link href={"/"} className="text-color_text font-bold">
                      پرفروش ترین گوشی های شیائومی در ماهی که گذشت
                    </Link>
                    <div className="w-full flex justify-between items-center mt-5">
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 text-secondary/50" />
                        <span className="text-secondary/50 ms-2 text-sm">
                          ۳ مهر ۱۴۰۳
                        </span>
                      </div>
                      <Link href={"/"} className="flex items-end ">
                        <span className="text-primary text-sm me-1 hover:me-0 transition-all duration-200">
                          بیشتر بخوانید
                        </span>
                        <ArrowLongLeftIcon className="w-5 h-5 text-primary" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
        <div className="container">
            <Link
              href={"/"}
              className="w-full rounded-xl p-2 flex justify-between lg:hidden bg-secondary hover:bg-primary transition-all duration-200"
            >
              <span className="text-white text-sm">مشاهده همه مقالات</span>
              <ChevronLeftIcon className="text-white size-5" />
            </Link>
          </div>
      </div>
    </section>
  );
}

export default LastArticles;
