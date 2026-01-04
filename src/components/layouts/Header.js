"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect } from "react";
import { useState } from "react";

import {
  ArrowRightEndOnRectangleIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import Sidebar from "./Sidebar";
import Dropdown from "../modules/Dropdown";
import SearchModal from "./SearchModal";
import Megamenu from "../modules/Megamenu";
import { UserIcon } from "@heroicons/react/24/outline";
import { toPersianDigits } from "@/src/utils/helpers";
import { CartContext } from "@/src/context/CartContext";

function Header({ isLogin }) {
  const [isOpen, setIsOpen] = useState(false);
  const {cart} = useContext(CartContext)

  const onClose = () => {
    setIsOpen(false);
  };


  return (
    <>
      <header className="rounded-xl shadow-md shadow-black/5 px-5 bg-white h-20 flex items-center z-10 border border-secondary/10">
        <div className="w-full rounded-2xl flex py-2  items-center">
          {/* --------- Logo ---------- */}
          <Link href={"/"}>
            <Image
              width={110}
              height={50}
              src={"/images/logo.webp"}
              alt="Logo Image"
            />
          </Link>
          {/* -------------Menu ------------ */}
          <ul className="hidden lg:flex gap-3  mr-12">
            <li>
              <Link
                href={"/"}
                className="text-primary py-2 border-b border-primary"
              >
                خانه
              </Link>
            </li>
            <li>
              <Link
                href={"/shop"}
                className="text-color_text hover:text-primary"
              >
                فروشگاه
              </Link>
            </li>
            {/* ------Mega-menu----- */}
            <Megamenu />
            {/* ------DropDown-1 ------ */}
            <Dropdown />
          </ul>

          {/* ------- Buttons -------- */}
          <div className="flex items-center gap-3 mr-auto">
            {/* ---------Search---------- */}
            <button
              className="h-10 px-3 bg-primary_hover rounded-md flex items-center justify-center group hover:bg-primary transition-all duration-100 ease-in"
              onClick={() => setIsOpen(true)}
            >
              <MagnifyingGlassIcon className="w-5 h-5 text-primary group-hover:text-white transition-all duration-100 ease-in" />
            </button>
            {/* -----------Login-------------- */}
            {isLogin ? (
              <Link
                href={"/my-account"}
                className="hidden  h-10 px-3 bg-primary_hover rounded-md lg:flex items-center justify-center group hover:bg-primary transition-all duration-100 ease-in"
              >
                <UserIcon className="w-5 h-5 text-primary group-hover:text-white transition-all duration-100 ease-in" />
                <span className="text-color_text group-hover:text-white transition-all duration-100 ease-in">
                  {isLogin}
                </span>
              </Link>
            ) : (
              <Link
                href={"/login-register"}
                className="hidden  h-10 px-3 bg-primary_hover rounded-md lg:flex items-center justify-center group hover:bg-primary transition-all duration-100 ease-in"
              >
                <ArrowRightEndOnRectangleIcon className="w-5 h-5 text-primary group-hover:text-white transition-all duration-100 ease-in" />
                <span className="text-color_text group-hover:text-white transition-all duration-100 ease-in">
                  ورود‌/عضویت
                </span>
              </Link>
            )}
            {/* ---------Cart---------- */}
            <div className="relative group">
              <Link
                href={"/"}
                className="relative h-10 px-3 bg-primary shadow-md shadow-primary rounded-md flex items-center justify-center"
              >
                <ShoppingBagIcon className="w-5 h-5 text-white" />
                <span className="absolute bottom-full text-white rounded-full bg-secondary p-2 w-5 h-5 flex justify-center items-center text-xs font-sans -right-1 -top-1">
                  {cart? Number(cart.length).toLocaleString("fa-IR") : toPersianDigits(0)}
                </span>
              </Link>
              <div className="absolute bg-white p-4 left-0 z-10 w-[280px] shadow-lg shadow-black/10 rounded-3xl top-5 transition-all duration-300 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-hover:top-full text-sm">
                {cart
                  ? cart.map((item, idx) => (
                      <div className="" key={idx}>

                        {/* ----detail-Product-Cart---- */}
                        <div className="flex items-start">
                          <Image
                            className="rounded-md ml-2"
                            src={item.image}
                            width={54}
                            height={54}
                            alt="Detail product"
                          />
                          <span className="line-clamp-2 text-xs font-bold text-black ml-1">
                            {item.name}
                          </span>
                          <button  className="bg-state-error-bg rounded-full p-1">
                            <XMarkIcon className="text-state-error size-4" />
                          </button>
                        </div>
                        <span
                          
                          className="text-neutral-gray-6 font-light my-3"
                        >
                          <small className="mx-1">x</small>
                          {item.count}
                          <bdi className="text-state-error-light font-bold">
                             {toPersianDigits(item.price)}
                             <span className="text-sm text-state-error-light">تومان</span>
                          </bdi>
                          
                          
                        </span>
                        {/* ----btn--- */}
                        <Link href={"/cart"}>
                          <button className="w-full shadow-[0px_4px_15px] shadow-primary/50 rounded-md bg-primary text-white mt-4 py-2 px-4">
                            مشاهده سبد‌خرید
                          </button>
                        </Link>
                        <Link href={"/checkout"}>
                          <button className="w-full shadow-[0px_4px_15px] shadow-state-success/50 rounded-md bg-state-success text-white mt-2 py-2 px-4">
                            تسویه حساب
                          </button>
                        </Link>
                      
                      </div>
                    ))
                  : "سبد خرید شما خالی است"}
              </div>
            </div>
            {/* --------Sidebar-Button------- */}

            {/* ------------- */}

            <Sidebar />
            {/* ------------- */}
          </div>
        </div>
      </header>
      <SearchModal isOpen={isOpen} onClose={onClose} />
    </>
  );
}

export default Header;
