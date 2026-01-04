"use client"
import AddToWishlist from "@/src/components/modules/AddToWishlist";
import { CartContext } from "@/src/context/CartContext";
import { toPersianDigits } from "@/src/utils/helpers";
import { MinusIcon, PlusIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";

import React, { useContext, useState } from "react";

function Detail({ product }) {
  const colors = product.details.find((item) => item.title === "color");
  const memory = product.details.find((item) => item.title === "memory");
  const ram = product.details.find((item) => item.title === "ram");
  const weight = product.details.find((item) => item.title === "weight");
  const os = product.details.find((item) => item.title === "os");
  const {addToCart} = useContext(CartContext)
  const [count, setCount] = useState(1)

  return (
    <>
      <div className="lg:col-span-4 col-span-12">
        <div className="w-full flex flex-col">
          <h1 className="text-2xl font-semibold text-secondary">
            {product.name}
          </h1>
          <p className="text-sm text-secondary/70 py-4 leading-7">
            {product.shortDescription}
          </p>
          <p className="flex gap-8 items-center">
            <span className="text-state-error text-2xl">
              {toPersianDigits(product.price)}
              <bdi className="text-state-error text-sm ms-1">تومان</bdi>
            </span>
            {/* <del className="text-secondary/50 text-lg">
              {Number(42500000).toLocaleString("fa-IR")}
              <bdi className="text-secondary/50 text-sm ">تومان</bdi>
            </del> */}
          </p>
          {/* ------Color------- */}
          <div className="flex mt-4">
            {colors.value.map((item, index) =>
              item === "آبی" ? (
                <div key={index} className="relative group flex justify-center items-center rounded-full min-w-7 min-h-7 p-[1px] border border-white hover:border-secondary transition-all duration-200 cursor-pointer">
                  <div className="w-[calc(100%-2px)] h-[calc(100%-2px)] bg-[#2f7cbf] rounded-full"></div>
                  <div className="absolute invisible group-hover:visible text-white text-xs px-1.5 py-0.5 rounded-md bg-secondary -top-6 ">
                    {item}
                  </div>
                </div>
              ) : (
                <div key={index} className="relative group flex justify-center items-center rounded-full min-w-7 min-h-7 p-[1px] border border-white hover:border-secondary transition-all duration-200 cursor-pointer">
                  <div className="w-[calc(100%-2px)] h-[calc(100%-2px)] bg-black rounded-full"></div>
                  <div className="absolute invisible group-hover:visible text-white text-xs px-1.5 py-0.5 rounded-md bg-secondary -top-6 ">
                    {item}
                  </div>
                </div>
              )
            )}
          </div>
          {/*  */}
          <div className="flex gap-4 mt-4">
            {memory.value.map((item, index) => (
              <div key={index} className="flex justify-center items-center p-2 text-sm border border-neutral-gray-6 rounded-md hover:border-secondary">
                {item}گیگ
              </div>
            ))}
          </div>
          {/* ------Counter----- */}
          <div className="flex  items-center mt-6  w-fit">
            <div className="bg-neutral-gray-3 p-3 rounded-lg h-12 flex items-center">
              <button onClick={() => setCount(prev => (prev + 1))} className="p-2 bg-white rounded-md">
                <PlusIcon  className="w-5 h-5" />
              </button>
              <span
                className="outline-none bg-transparent h-full w-12 text-center"
              >{count}</span>
              <button onClick={() => setCount(prev => Math.max(prev - 1 ,1))} className="p-2 bg-white rounded-md">
                <MinusIcon  className="w-5 h-5" />
              </button>
            </div>
            <button  onClick={() => {
              
              addToCart(product, count)
              }} className="text-white bg-primary p-3 rounded-lg mr-3">
              افزودن‌به‌سبد‌خرید
            </button>
            
              <AddToWishlist productId={product._id}/>
            
          </div>
        </div>
      </div>
      {/* --------Table-deatil */}
      <div className="lg:col-span-4 col-span-12">
        <div className="flex flex-col bg-[linear-gradient(180deg,#E8A20D17_0%,#E8A20D00_100%)] rounded-3xl p-8">
          {/* <span className="text-color_text">SKU 456123</span> */}
          <span className="flex items-center">
            <span className="text-color_text font-bold">دسته‌بندی: </span>
            <Link href={"/shop"} className="text-neutral-gray-7 text-sm">
              لپ‌تاپ
            </Link>
          </span>
          <div className="mt-4">
            <table className="w-full">
              <tbody>
                <tr className="w-full border-b border-neutral-gray-4">
                  <th className="w-[150px] bg-[#f8f4eb] font-bold text-secondary p-4 text-sm">
                    رنگ
                  </th>
                  <td className="bg-[#f8f4eb]">
                    {colors.value.map((color, index) => (
                      <p key={index} className="text-neutral-gray-9 text-sm ">{color}</p>
                    ))}
                  </td>
                </tr>
                <tr className="w-full border-b border-neutral-gray-4">
                  <th className="w-[150px]  font-bold text-secondary p-4 text-sm">
                    رم
                  </th>
                  <td className="">
                    {ram.value.map((item, index) => (
                      <p key={index} className="text-neutral-gray-9 text-sm mr-1">
                        {item} گیگابایت
                      </p>
                    ))}
                  </td>
                </tr>
                <tr className="w-full border-b border-neutral-gray-4">
                  <th className="w-[150px] bg-[#f8f4eb]  font-bold text-secondary p-4 text-sm">
                    وزن
                  </th>
                  <td className="bg-[#f8f4eb] ">
                    {weight.value > 1000 ? (
                      <p className="text-neutral-gray-9 text-sm">
                        {toPersianDigits((weight.value / 1000).toFixed(2))} کیلوگرم
                      </p>
                    ) : (
                      <p className="text-neutral-gray-9 text-sm">
                        {toPersianDigits(weight.value)} گرم
                      </p>
                    )}
                  </td>
                </tr>
                <tr className="w-full border-b border-neutral-gray-4">
                  <th className="w-[150px]  font-bold text-secondary p-4 text-sm">
                    حافظه
                  </th>
                  <td className="">
                    {memory.value.map((item,index) => (
                      <p key={index} className="text-neutral-gray-9 text-sm mr-1">{item} گیگابایت</p>
                    ))}
                  </td>
                </tr>
                <tr className="w-full border-b border-neutral-gray-4">
                  <th className="w-[150px] bg-[#f8f4eb]  font-bold text-secondary p-4 text-sm">
                    سیستم‌عامل
                  </th>
                  <td className="bg-[#f8f4eb] ">
                    <p className="text-neutral-gray-9 text-sm">
                      {os.value}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="mt-5 flex w-full">
              <div className="w-full flex items-center justify-center border-l border-secondary/20 flex-col gap-2.5">
                <Image
                  width={32}
                  height={32}
                  className=""
                  src="/images/icon/days-return.svg"
                  alt="icon days-return"
                />
                <p className="text-xs text-nowrap text-color_text mb-2">
                  7 روز ضمانت بازگشت کالا
                </p>
              </div>
              <div className="w-full flex items-center justify-center border-l border-secondary/20 flex-col gap-2.5">
                <Image
                  width={32}
                  height={32}
                  className=""
                  src="/images/icon/cash-on-delivery.svg"
                  alt="icon cash-on-delivery"
                />
                <p className="text-xs text-nowrap text-color_text mb-2">
                  امکان پرداخت در محل
                </p>
              </div>
              <div className="w-full flex items-center  justify-center flex-col gap-2.5">
                <Image
                  width={32}
                  height={32}
                  className=""
                  src="/images/icon/original-products.svg"
                  alt="icon days-return"
                />
                <p className="text-xs text-nowrap text-color_text mb-2">
                  ضمانت اصل بودن کالا
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Detail;
