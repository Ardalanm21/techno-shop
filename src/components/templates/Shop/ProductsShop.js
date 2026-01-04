import { PlusIcon } from "@heroicons/react/20/solid";
import { EyeIcon, HeartIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";

function ProductsShop() {
  return (
    <div className="grid grid-cols-12 w-full gap-3 mt-5">
      {Array(5)
        .fill(0)
        .map((index) => (
          <div className="col-span-6 lg:col-span-3 relative mb-8 w-full p-2 flex flex-col transition-all duration-300  cursor-pointer bg-white rounded-2xl shadow-lg shadow-black/10 hover:border hover:border-primary group">
            <div className="p-2 relative group overflow-hidden">
              <Image
                src={"/images/offer/key-2.jpg"}
                className="w-full h-full group-hover:opacity-10 transition-all duration-200"
                width={300}
                height={300}
                objectFit="contain"
                alt="Offe_Product Image"
              />
              {/* ------------Buttons---------- */}
              <div className="absolute w-full h-full -top-full flex justify-center items-center gap-1.5 group-hover:top-0 right-0 ">
                <span className="w-10 h-10 bg-white shadow-lg shadow-black/20 rounded-lg flex justify-center items-center opacity-0 -translate-y-3 group-hover:translate-y-3 group-hover:opacity-100 duration-100 animate-fadeIn delay-75 ">
                  <HeartIcon strokeWidth={2} className="text-primary w-5 h-5" />
                </span>

                <span className="w-10 h-10 bg-white shadow-lg shadow-black/20 rounded-lg flex justify-center items-center opacity-0 -translate-y-3 group-hover:translate-y-3 group-hover:opacity-100 duration-300 animate-fadeIn delay-100">
                  <EyeIcon strokeWidth={2} className="text-primary w-5 h-5" />
                </span>
              </div>
            </div>

            {/* ---------- Product-Detail ----------- */}
            <div className="p-2">
              <h3 className="text-color_text text-sm font-bold line-clamp-2">
                {" "}
                کیبورد بی سیم لاجیتک مدل K380
              </h3>
              <div className="flex flex-col my-5">
                <span className="text-lg text-primary font-bold">
                  {Number(36000000).toLocaleString("fa-IR")}
                </span>
                <del className="text-secondary/50">
                  {Number(37000000).toLocaleString("fa-IR")}
                  تومان
                </del>
              </div>
            </div>

            {/* --------Button Add-To-Cart------ */}
            <button className="w-10 h-10 rounded-full bg-primary absolute -bottom-5 left-5 flex justify-center items-center">
              <PlusIcon className="text-white w-6 h-6" />
            </button>
          </div>
        ))}
    </div>
  );
}

export default ProductsShop;
