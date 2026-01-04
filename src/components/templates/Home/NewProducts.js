"use client";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";

// import required modules
import { Grid, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { EyeIcon } from "@heroicons/react/24/outline";
import SectionTitle from "@/src/components/modules/SectionTitle";
import DetailProductModal from "@/src/components/layouts/DetailProductModal";
import { toPersianDigits } from "@/src/utils/helpers";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";

export default function NewProducts() {
  const [isOpen, setIsOpen] = useState(false);
  const onClose = () => {
    setIsOpen(false);
  };
  return (
    <>
      <section className="py-10">
        <div className="container mx-auto flex-grow flex-shrink flex-col justify-start items-start h-full w-full">
          <SectionTitle title={"جدیدترین محصولات"} link={"مشاهده همه"} />
          {/* ------Products--------- */}
          <Swiper
            // slidesPerView={3}
            data-aos="fade-right"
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
            modules={[Grid, Navigation]}
            className="swiper-category h-full px-2  pb-2"
          >
            {/* ---------BackDrop------- */}
            <div className="swiper-backdrop-button-prev"></div>
            <div className="swiper-backdrop-button-next"></div>
            {/* ------------------------ */}
            {Array(4)
              .fill(0)
              .map(() => (
                <SwiperSlide className="h-[500px]">
                  {/* Product-1 */}
                  <div className="flex rounded-xl w-full h-[140px] mb-6 bg-white shadow-lg shadow-black/10 cursor-pointer group hover:border hover:border-primary hover:shadow-lg hover:shadow-link_hover transition-all duration-200 ease-in-out">
                    <div className="relative overflow-hidden p-2 flex items-center">
                      <Image
                        className="group-hover:opacity-30"
                        src={"/images/offer/band-2.jpg"}
                        width={120}
                        height={120}
                        quality={100}
                        alt="NewProduct Image"
                      />
                      <div className="absolute -top-[50px] group-hover:top-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-b-lg">
                        <Link href={"/"}>
                          <ShoppingCartIcon
                            strokeWidth={2}
                            className="w-5 h-5"
                          />
                        </Link>
                      </div>
                      <div
                        onClick={() => setIsOpen(true)}
                        className="absolute -bottom-[50px] group-hover:bottom-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-t-lg"
                      >
                        <EyeIcon strokeWidth={2} className="w-5 h-5" />
                      </div>
                    </div>
                    {/* -------Content--------- */}
                    <div className="flex flex-col p-4">
                      <Link href={"/"} className="text-color_text font-bold">
                        اسپیکر بلوتوثی قابل حمل جی بی ال مدل mini M3
                      </Link>
                      {/* ----Price--- */}
                      <div className="flex  items-center ">
                        <div className="w-10 h-10 ml-4 bg-secondary/10 border border-secondary flex justify-center items-center rounded-xl text-color_text">
                          <h3 className="text-color_text  text-lg">
                            {toPersianDigits(3)}%
                          </h3>
                        </div>
                        <div className="flex flex-col mt-2">
                          <span className="text-primary text-lg font-bold whitespace-nowrap">
                            {Number(140000).toLocaleString("fa-IR")}
                          </span>
                          <del className="text-sm text-secondary/50 whitespace-nowrap ">
                            {Number(160000).toLocaleString("fa-IR")}تومان
                          </del>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Product-2 */}
                  <div className="flex rounded-xl w-full h-[140px] mb-6 bg-white shadow-lg shadow-black/10 cursor-pointer group hover:border hover:border-primary hover:shadow-lg hover:shadow-link_hover transition-all duration-200 ease-in-out">
                    <div className="relative overflow-hidden p-2 flex items-center">
                      <Image
                        className="group-hover:opacity-30 w-full align-middle"
                        src={"/images/offer/band.jpg"}
                        width={120}
                        height={120}
                        quality={100}
                        objectFit="contain"
                        alt="NewProduct Image"
                      />
                      <div className="absolute -top-[50px] group-hover:top-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-b-lg">
                        <Link href={"/"}>
                          <ShoppingCartIcon
                            strokeWidth={2}
                            className="w-5 h-5"
                          />
                        </Link>
                      </div>
                      <div className="absolute -bottom-[50px] group-hover:bottom-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-t-lg">
                        <EyeIcon strokeWidth={2} className="w-5 h-5" />
                      </div>
                    </div>
                    {/* -------Content--------- */}
                    <div className="flex flex-col p-4">
                      <Link href={"/"} className="text-color_text font-bold">
                        اسپیکر بلوتوثی قابل حمل جی بی ال مدل mini M3
                      </Link>
                      {/* ----Price--- */}
                      <div className="flex flex-col mt-2">
                        <span className="text-primary text-lg font-bold whitespace-nowrap">
                          {Number(140000).toLocaleString("fa-IR")}
                        </span>
                        <del className="text-sm text-secondary/50 whitespace-nowrap ">
                          {Number(160000).toLocaleString("fa-IR")}تومان
                        </del>
                      </div>
                    </div>
                  </div>
                  {/* Product-3 */}
                  <div className="flex rounded-xl w-full h-[140px] mb-6 bg-white shadow-lg shadow-black/10 cursor-pointer group hover:border hover:border-primary hover:shadow-lg hover:shadow-link_hover transition-all duration-200 ease-in-out">
                    <div className="relative overflow-hidden p-2 flex items-center">
                      <Image
                        className="group-hover:opacity-30"
                        src={"/images/offer/key-1.jpg"}
                        width={120}
                        height={120}
                        quality={100}
                        alt="NewProduct Image"
                      />
                      <div className="absolute -top-[50px] group-hover:top-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-b-lg">
                        <Link href={"/"}>
                          <ShoppingCartIcon
                            strokeWidth={2}
                            className="w-5 h-5"
                          />
                        </Link>
                      </div>
                      <div className="absolute -bottom-[50px] group-hover:bottom-0 transition-all duration-200 ease-in-out w-10 h-14 flex items-center justify-center text-white bg-primary left-0 right-0 mx-auto rounded-t-lg">
                        <EyeIcon strokeWidth={2} className="w-5 h-5" />
                      </div>
                    </div>
                    {/* -------Content--------- */}
                    <div className="flex flex-col p-4">
                      <Link href={"/"} className="text-color_text font-bold">
                        اسپیکر بلوتوثی قابل حمل جی بی ال مدل mini M3
                      </Link>
                      {/* ----Price--- */}
                      <div className="flex flex-col mt-2">
                        <span className="text-primary text-lg font-bold whitespace-nowrap">
                          {Number(140000).toLocaleString("fa-IR")}
                        </span>
                        <del className="text-sm text-secondary/50 whitespace-nowrap ">
                          {Number(160000).toLocaleString("fa-IR")}تومان
                        </del>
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
              <span className="text-white text-sm">مشاهده همه</span>
              <ChevronLeftIcon className="text-white size-5" />
            </Link>
          </div>
        </div>
      </section>
      <DetailProductModal isOpen={isOpen} onClose={onClose} />
    </>
  );
}
