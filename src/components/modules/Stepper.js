"use client";
import {
  CheckCircleIcon,
  ChevronDoubleLeftIcon,
  PencilSquareIcon,
  ShoppingCartIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

function Stepper() {
  const pathname = usePathname();
  return (
    <div className="w-full  flex items-center min-h-40 overflow-x-auto">
      {/* ------------Step-1-------- */}
      {pathname === "/cart" ? (
          <Link
            className="flex items-center justify-center w-full relative gap-3.5 h-[100px]"
            href={"/cart"}
          >
            <div className="bg-primary border-2 border-dashed border-white text-white shadow-[5px_3px_20px] shadow-primary/50  active w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center rounded-xl lg:rounded-3xl ml-3.5 shrink-0">
              <ShoppingCartIcon className="size-5 lg:size-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-neutral-gray-6 font-sans">
                قدم‌اول
              </span>
              <span className="text-primary font-bold text-sm lg:text-lg">سبد‌خرید</span>
            </div>
          </Link>
        ) : (
          <Link
            className="flex items-center justify-center w-full relative gap-3.5 h-[100px]"
            href={"/cart"}
          >
            <div className="bg-transparent border-2 border-dashed border-primary text-primary  active w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center rounded-xl lg:rounded-3xl ml-3.5 shrink-0">
              <ShoppingCartIcon className="size-5 lg:size-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-neutral-gray-6 font-sans">
                قدم‌اول
              </span>
              <span className="text-secondary font-bold text-sm lg:text-lg">سبد‌خرید</span>
            </div>
          </Link>
        )}

      <div className="mx-6 lg:mx-12">
        <ChevronDoubleLeftIcon className=" size-10 text-[#ddd]" />
      </div>

      {/* ----------Step-2---------- */}
      {pathname === "/checkout" ? (
        <Link
          className="flex items-center justify-center w-full relative gap-3.5 h-[100px]"
          href={"/checkout"}
        >
          <div className="bg-primary border-dashed border-2 shadow-[5px_3px_20px] shadow-primary/50 border-white text-white active w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center rounded-xl lg:rounded-3xl ml-3.5 shrink-0">
            <PencilSquareIcon className="size-5 lg:size-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-neutral-gray-6 font-sans">
              قدم‌دوم
            </span>
            <span className="text-primary font-bold text-sm lg:text-lg">
              ‌بررسی‌نهایی‌وپرداخت
            </span>
          </div>
        </Link>
      ) : (
        <Link
          className="flex items-center justify-center w-full relative gap-3.5 h-[100px]"
          href={"/checkout"}
        >
          <div className="bg-transparent border-dashed border-2 border-neutral-gray-6 text-neutral-gray-6  active w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center rounded-xl lg:rounded-3xl ml-3.5 shrink-0">
            <PencilSquareIcon className="size-5 lg:size-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-neutral-gray-6 font-sans">
              قدم‌دوم
            </span>
            <span className="text-neutral-gray-7 font-bold text-sm lg:text-lg">
              ‌بررسی‌نهایی‌وپرداخت
            </span>
          </div>
        </Link>
      )}

      <div className="mx-6 lg:mx-12">
        <ChevronDoubleLeftIcon className="size-10 text-[#ddd]" />
      </div>
      {/* ---Step-3 */}
      <Link
        className="flex items-center justify-center w-full relative gap-3.5 h-[100px]"
        href={"/cart"}
      >
        <div className="bg-transparent border-dashed border-2 border-neutral-gray-6 text-neutral-gray-6 shadow-[5px_3px_20px_rgba(#e8a20d,0.5)] active w-12 h-12 lg:w-20 lg:h-20 flex items-center justify-center rounded-xl lg:rounded-3xl ml-3.5 shrink-0">
          <CheckCircleIcon className="size-5 lg:size-10" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-neutral-gray-6 font-sans">قدم‌آخر</span>
          <span className="text-neutral-gray-7 font-bold text-sm lg:text-lg">اتمام</span>
        </div>
      </Link>
    </div>
  );
}

export default Stepper;
