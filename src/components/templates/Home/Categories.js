"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import Image from "next/image";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";

function Categories() {
  return (
    <section className="py-20 pt-5" >
      <div className="container">
        <div className="swiper-category" data-aos="fade-right">
          <Swiper
            spaceBetween={20}
            breakpoints={{
              320: {
                slidesPerView: 2.25,
                // spaceBetween: 0,
              },

              640: {
                slidesPerView: 4.25,
                // spaceBetween: 40,
              },
              992: {
                slidesPerView: 6.25,
              },
            }}
            navigation={true}
            modules={[Navigation]}
            className="swiper-category"
          >
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-1.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">موبایل</h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2 ">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-2.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">ساعت و بند</h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-3.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">
                  شبکه و ارتباطات
                </h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-4.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">صوتی و تصویری</h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-5.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">
                  کامپیوتر و ماشین اداری
                </h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-6.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">گیمینگ</h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="relative cursor-pointer">
              <div className="product-item pb-4 gap-2 flex flex-col justify-center items-center bg-[#FCEED2] rounded-t-[200px] rounded-b-[40px] py-0 px-7 mt-16 h-full hover:bg-link_hover group">
                <div className="w-full mb-2 -mt-12 text-center relative">
                  <Image
                    quality={100}
                    objectFit="contain"
                    src={"/images/category/cat-7.png"}
                    alt="Category Image"
                    width={200}
                    height={150}
                    className=" w-full h-auto"
                  />
                </div>
                <h5 className="text-color_text line-clamp-1">لپتاپ و تبلت</h5>
                <div className="flex gap-1 items-center relative w-fit justify-center px-2">
                  <span className="text-secondary/50 text-xs">8</span>
                  <span className="text-secondary/50 text-xs">محصول</span>
                  <ArrowLeftIcon className="w-8 h-5 text-primary absolute left-0 opacity-0  group-hover:-left-5 group-hover:opacity-100  transition-all duration-150 ease-in" />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Categories;
