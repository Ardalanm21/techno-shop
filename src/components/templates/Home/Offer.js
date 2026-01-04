"use client";
import { ChevronLeftIcon, PlusIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";



import ProductOffer from "@/src/components/modules/ProductOffer";

function Offer() {
 
  return (
    <>
      <section className="py-10">
        <div className="container mx-auto">
          <div className="min-h-[364px] rounded-2xl bg-[url('/images/Rectangle-2.svg')] bg-top lg:bg-[url('/images/Rectangle.svg')] bg-no-repeat  lg:bg-right lg:bg-contain">
            <div className="grid grid-cols-12">
              <div className="col-span-12 lg:col-span-4" data-aos="fade-up">
                <div className="w-full p-2 flex flex-row lg:flex-col transition-all duration-200 ease-in cursor-pointer gap-3 items-center justify-between lg:justify-center">
                  <Image
                    src={"/images/offer/off-3.webp"}
                    width={300}
                    height={350}
                    quality={100}
                    objectFit="contain"
                    className="w-3/4 hidden lg:block"
                    alt="Offer Image"
                  />
                  {/* <Image
                    src={"/images/offer/off-3-mob.webp"}
                    width={300}
                    height={350}
                    quality={100}
                    objectFit="contain"
                    className="w-20 block lg:hidden"
                    alt="Offer Image"
                  /> */}
                  <div className="flex flex-col items-start p-2 lg:items-center  w-full">
                    <h2 className="text-white  lg:text-3xl font-bold">
                      پیشنهاد شگفت&zwnj;انگیز
                    </h2>
                    <h2 className="text-black text-sm lg:text-xl ">تا 30% تخفیف</h2>
                  </div>
                  <Link
                    href={"/"}
                    className="hidden text-white whitespace-nowrap text-sm lg:text-lg py-1 px-4 lg:py-3 lg:px-8 border-2 border-white rounded-xl bg-[#FFFFFF1C] lg:flex gap-1 items-center group hover:bg-white transition-all duration-100 ease-linear hover:text-primary"
                  >
                    مشاهده همه
                    <ChevronLeftIcon className="text-white w-6 h-6 font-bold group-hover:text-primary transition-all duration-100 ease-linear" />
                  </Link>
                  <Link
                    href={"/"}
                    className="flex text-white whitespace-nowrap text-sm lg:text-lg py-1 px-4 lg:py-3 lg:px-8 border-2 border-white rounded-xl bg-[#FFFFFF1C] lg:hidden gap-1 items-center group hover:bg-white transition-all duration-100 ease-linear hover:text-primary"
                  >
  
                    <ChevronLeftIcon className="text-white w-6 h-6 font-bold group-hover:text-primary transition-all duration-100 ease-linear" />
                  </Link>
                </div>
              </div>
              <ProductOffer/>
            </div>
          </div>
        </div>
      </section>
      
    </>
  );
}

export default Offer;
