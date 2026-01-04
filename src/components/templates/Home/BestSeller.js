"use client";
import {
  EyeIcon,
  HeartIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function BestSeller() {
  const [activeTab, setActive] = useState(0);

  const tabs = [
    {
      id: 0,
      label: "کیبورد",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M6 13H6.01M6 17H6.01M10 13H10.01M14 13H14.01M18 17H18.01M18 13H18.01M16 3V5H8V9M10 17H14M5.2 21H18.8C19.9201 21 20.4802 21 20.908 20.782C21.2843 20.5903 21.5903 20.2843 21.782 19.908C22 19.4802 22 18.9201 22 17.8V12.2C22 11.0799 22 10.5198 21.782 10.092C21.5903 9.71569 21.2843 9.40973 20.908 9.21799C20.4802 9 19.9201 9 18.8 9H5.2C4.07989 9 3.51984 9 3.09202 9.21799C2.71569 9.40973 2.40973 9.71569 2.21799 10.092C2 10.5198 2 11.0799 2 12.2V17.8C2 18.9201 2 19.4802 2.21799 19.908C2.40973 20.2843 2.71569 20.5903 3.09202 20.782C3.51984 21 4.0799 21 5.2 21Z"
            // stroke="#585858"
            className="stroke-[#585858]"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
      icon_active: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M6 13H6.01M6 17H6.01M10 13H10.01M14 13H14.01M18 17H18.01M18 13H18.01M16 3V5H8V9M10 17H14M5.2 21H18.8C19.9201 21 20.4802 21 20.908 20.782C21.2843 20.5903 21.5903 20.2843 21.782 19.908C22 19.4802 22 18.9201 22 17.8V12.2C22 11.0799 22 10.5198 21.782 10.092C21.5903 9.71569 21.2843 9.40973 20.908 9.21799C20.4802 9 19.9201 9 18.8 9H5.2C4.07989 9 3.51984 9 3.09202 9.21799C2.71569 9.40973 2.40973 9.71569 2.21799 10.092C2 10.5198 2 11.0799 2 12.2V17.8C2 18.9201 2 19.4802 2.21799 19.908C2.40973 20.2843 2.71569 20.5903 3.09202 20.782C3.51984 21 4.0799 21 5.2 21Z"
            // stroke="#585858"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
    },

    {
      id: 1,
      label: "اسپیکر و بلندگو",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M19.0008 17.5V6.5C19.0637 5.37366 18.6784 4.2682 17.9289 3.42505C17.1794 2.5819 16.1267 2.06958 15.0008 2H9.00079C7.87484 2.06958 6.82222 2.5819 6.07275 3.42505C5.32328 4.2682 4.93788 5.37366 5.00079 6.5V17.5C4.93788 18.6263 5.32328 19.7317 6.07275 20.5748C6.82222 21.418 7.87484 21.9303 9.00079 21.9999H15.0008C16.1267 21.9303 17.1794 21.418 17.9289 20.5748C18.6784 19.7317 19.0637 18.6263 19.0008 17.5V17.5Z"
            className="stroke-[#585858]"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path
            d="M12 18.5C13.933 18.5 15.5 16.933 15.5 15C15.5 13.067 13.933 11.5 12 11.5C10.067 11.5 8.5 13.067 8.5 15C8.5 16.933 10.067 18.5 12 18.5Z"
            className="stroke-[#585858]"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path
            d="M14 6H10"
            className="stroke-[#585858]"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
      icon_active: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M19.0008 17.5V6.5C19.0637 5.37366 18.6784 4.2682 17.9289 3.42505C17.1794 2.5819 16.1267 2.06958 15.0008 2H9.00079C7.87484 2.06958 6.82222 2.5819 6.07275 3.42505C5.32328 4.2682 4.93788 5.37366 5.00079 6.5V17.5C4.93788 18.6263 5.32328 19.7317 6.07275 20.5748C6.82222 21.418 7.87484 21.9303 9.00079 21.9999H15.0008C16.1267 21.9303 17.1794 21.418 17.9289 20.5748C18.6784 19.7317 19.0637 18.6263 19.0008 17.5V17.5Z"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path
            d="M12 18.5C13.933 18.5 15.5 16.933 15.5 15C15.5 13.067 13.933 11.5 12 11.5C10.067 11.5 8.5 13.067 8.5 15C8.5 16.933 10.067 18.5 12 18.5Z"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path
            d="M14 6H10"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
    },
    {
      id: 2,
      label: "تبلت اپل",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M12 18H12.01M8.2 21H15.8C16.9201 21 17.4802 21 17.908 20.782C18.2843 20.5903 18.5903 20.2843 18.782 19.908C19 19.4802 19 18.9201 19 17.8V6.2C19 5.0799 19 4.51984 18.782 4.09202C18.5903 3.71569 18.2843 3.40973 17.908 3.21799C17.4802 3 16.9201 3 15.8 3H8.2C7.0799 3 6.51984 3 6.09202 3.21799C5.71569 3.40973 5.40973 3.71569 5.21799 4.09202C5 4.51984 5 5.07989 5 6.2V17.8C5 18.9201 5 19.4802 5.21799 19.908C5.40973 20.2843 5.71569 20.5903 6.09202 20.782C6.51984 21 7.07989 21 8.2 21Z"
            // stroke="#000000"
            className="stroke-[#585858]"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
      icon_active: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M12 18H12.01M8.2 21H15.8C16.9201 21 17.4802 21 17.908 20.782C18.2843 20.5903 18.5903 20.2843 18.782 19.908C19 19.4802 19 18.9201 19 17.8V6.2C19 5.0799 19 4.51984 18.782 4.09202C18.5903 3.71569 18.2843 3.40973 17.908 3.21799C17.4802 3 16.9201 3 15.8 3H8.2C7.0799 3 6.51984 3 6.09202 3.21799C5.71569 3.40973 5.40973 3.71569 5.21799 4.09202C5 4.51984 5 5.07989 5 6.2V17.8C5 18.9201 5 19.4802 5.21799 19.908C5.40973 20.2843 5.71569 20.5903 6.09202 20.782C6.51984 21 7.07989 21 8.2 21Z"
            // stroke="#000000"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      ),
    },
    {
      id: 3,
      label: "لپ‌تاپ لنوو",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M19.6471 15.5357H4.35294M19.6471 15.5357V8C19.6471 6.11438 19.6471 5.17157 19.0613 4.58579C18.4755 4 17.5327 4 15.6471 4H8.35294C6.46732 4 5.52451 4 4.93873 4.58579C4.35294 5.17157 4.35294 6.11438 4.35294 8V15.5357M19.6471 15.5357L21.3911 17.3358C21.4356 17.3818 21.4579 17.4048 21.4787 17.4276C21.7998 17.7802 21.9843 18.2358 21.999 18.7124C22 18.7433 22 18.7753 22 18.8393C22 18.9885 22 19.0631 21.996 19.1261C21.9325 20.1314 21.1314 20.9325 20.1261 20.996C20.0631 21 19.9885 21 19.8393 21H4.16068C4.01148 21 3.93688 21 3.87388 20.996C2.86865 20.9325 2.06749 20.1314 2.00398 19.1261C2 19.0631 2 18.9885 2 18.8393C2 18.7753 2 18.7433 2.00096 18.7124C2.01569 18.2358 2.20022 17.7802 2.52127 17.4276C2.54208 17.4048 2.56438 17.3818 2.60888 17.3358L4.35294 15.5357"
            // stroke="#1C274C"
            className="stroke-[#585858]"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>
          <path
            opacity="0.5"
            d="M9.5 18.5H14.5"
            // stroke="#1C274C"
            className="stroke-[#585858]"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>
          <path
            opacity="0.5"
            d="M12.75 6.75C12.75 7.16421 12.4142 7.5 12 7.5C11.5858 7.5 11.25 7.16421 11.25 6.75C11.25 6.33579 11.5858 6 12 6C12.4142 6 12.75 6.33579 12.75 6.75Z"
            fill="#1C274C"
          ></path>
        </svg>
      ),
      icon_active: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          className="w-9 h-9"
        >
          <path
            d="M19.6471 15.5357H4.35294M19.6471 15.5357V8C19.6471 6.11438 19.6471 5.17157 19.0613 4.58579C18.4755 4 17.5327 4 15.6471 4H8.35294C6.46732 4 5.52451 4 4.93873 4.58579C4.35294 5.17157 4.35294 6.11438 4.35294 8V15.5357M19.6471 15.5357L21.3911 17.3358C21.4356 17.3818 21.4579 17.4048 21.4787 17.4276C21.7998 17.7802 21.9843 18.2358 21.999 18.7124C22 18.7433 22 18.7753 22 18.8393C22 18.9885 22 19.0631 21.996 19.1261C21.9325 20.1314 21.1314 20.9325 20.1261 20.996C20.0631 21 19.9885 21 19.8393 21H4.16068C4.01148 21 3.93688 21 3.87388 20.996C2.86865 20.9325 2.06749 20.1314 2.00398 19.1261C2 19.0631 2 18.9885 2 18.8393C2 18.7753 2 18.7433 2.00096 18.7124C2.01569 18.2358 2.20022 17.7802 2.52127 17.4276C2.54208 17.4048 2.56438 17.3818 2.60888 17.3358L4.35294 15.5357"
            // stroke="#1C274C"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>
          listrokeLinejoin{" "}
          <path
            opacity="0.5"
            d="M9.5 18.5H14.5"
            // stroke="#1C274C"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>
          listrokeLinejoin{" "}
          <path
            opacity="0.5"
            d="M12.75 6.75C12.75 7.16421 12.4142 7.5 12 7.5C11.5858 7.5 11.25 7.16421 11.25 6.75C11.25 6.33579 11.5858 6 12 6C12.4142 6 12.75 6.33579 12.75 6.75Z"
            fill="#1C274C"
          ></path>
        </svg>
      ),
    },
  ];
  return (
    <section className="py-10 bg-[#3c3c3c] relative">
      {/* ----------Shape------- */}
      <div
        className="rotate-180 absolute overflow-hidden left-0 w-full top-[-1px] h-[100px]"
        aria-hidden="true"
        data-negative="true"
        dir="ltr"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="w-[calc(180%+1.3px)] -z-10 h-full block left-1/2 relative -translate-x-1/2 align-middle"
        >
          <path
            className="elementor-shape-fill"
            d="M500,97C126.7,96.3,0.8,19.8,0,0v100l1000,0V1C1000,19.4,873.3,97.8,500,97z"
            fill="#fff"
          ></path>
        </svg>{" "}
      </div>
      {/* Shape-2 */}
      <div
        className="rotate-180 absolute overflow-hidden left-0 w-full bottom-[-1px] h-[160px]"
        aria-hidden="true"
        data-negative="false"
        dir="ltr"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="w-[calc(180%+1.3px)] -z-10 h-full block left-1/2 relative -translate-x-1/2 align-middle"
        >
          <path
            className="elementor-shape-fill"
            d="M1000,4.3V0H0v4.3C0.9,23.1,126.7,99.2,500,100S1000,22.7,1000,4.3z"
            fill="#fff"
          ></path>
        </svg>{" "}
      </div>
      {/* ================= */}
      <div className="container flex flex-col items-center p-3 gap-5">
        <h2 className="text-primary text-3xl font-bold [text-shadow:1px_3px_0px_rgba(0,0,0,0.47)]">
          دسته‌بندی‌های پرفروش
        </h2>
        <div className="w-full text-center p-1 h-2">
          <span className="w-1/4 border-t-4 border-[#FFFFFF2E] border-dotted h-1 mx-auto block"></span>
        </div>
        {/* ------------Buttons----------- */}
        <div className="flex justify-center mb-8 w-full">
          <ul className="flex items-center justify-center gap-6 w-full">
            {tabs.map((tab) =>
              activeTab === tab.id ? (
                <li
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="flex flex-col cursor-pointer gap-3 items-center justify-center pb-2 relative before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:rounded-full before:h-[3px] before:bg-white"
                >
                  <div>{tab.icon_active}</div>
                  <span className="text-sm font-bold text-white">
                    {tab.label}
                  </span>
                </li>
              ) : (
                <li
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="flex flex-col cursor-pointer gap-3 items-center justify-center pb-2 relative group"
                >
                  <div>{tab.icon}</div>
                  <span className="text-sm font-bold text-[#bfb9aa] group-hover:text-white">
                    {tab.label}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>
        {/* ---------------Products--------------- */}

        <div className="grid grid-cols-12 z-10 gap-4" data-aos="fade-up">
          {Array(6)
            .fill(0)
            .map((_,index) => (
              <div key={index} className="col-span-6 lg:col-span-2 relative overflow-hidden  w-full p-2 flex flex-col transition-all duration-300  cursor-pointer bg-white rounded-2xl shadow-lg shadow-black/10 hover:border hover:border-primary group">
                <div className="p-2 relative group">
                  <Image
                    src={`${activeTab === 0 && "/images/offer/key-1.jpg" || activeTab === 1 && "/images/offer/band.jpg" || activeTab === 2 && "/images/offer/ipad.jpg" || activeTab === 3 && "/images/offer/laptop.jpg"}`}
                    className="w-full h-full group-hover:opacity-10 transition-all duration-200"
                    width={300}
                    height={300}
                    objectFit="contain"
                    alt="Offer_Product Image"
                  />

                  {/* ------------Buttons---------- */}
                  <div className="absolute w-full h-full -top-full flex justify-center items-center gap-2 group-hover:top-0 right-0 transition-all duration-300">
                    {/* ----------- سبد خرید ----------- */}
                    <div className="group/icon relative">
                      <span className="w-10 h-10 bg-white shadow-lg shadow-black/20 rounded-lg flex justify-center items-center opacity-0 -translate-y-3 group-hover:translate-y-3 group-hover:opacity-100 duration-200 animate-fadeIn delay-150 cursor-pointer">
                        <ShoppingCartIcon
                          strokeWidth={2}
                          className="text-primary w-5 h-5"
                        />
                      </span>
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 group-hover/icon:-translate-y-1 transition-all duration-200 whitespace-nowrap">
                        افزودن به سبد خرید
                      </span>
                    </div>

                    {/* ----------- مشاهده محصول ----------- */}
                    <div className="group/icon relative">
                      <span className="w-10 h-10 bg-white shadow-lg shadow-black/20 rounded-lg flex justify-center items-center opacity-0 -translate-y-3 group-hover:translate-y-3 group-hover:opacity-100 duration-300 animate-fadeIn delay-300 cursor-pointer">
                        <EyeIcon
                          strokeWidth={2}
                          className="text-primary w-5 h-5"
                        />
                      </span>
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 group-hover/icon:-translate-y-1 transition-all duration-200 whitespace-nowrap">
                        مشاهده محصول
                      </span>
                    </div>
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
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

export default BestSeller;
