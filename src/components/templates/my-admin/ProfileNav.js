"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaCompass, FaUsers } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  ChatBubbleLeftEllipsisIcon,
  ReceiptPercentIcon,
  TicketIcon,
} from "@heroicons/react/20/solid";


function ProfileNav({ username }) {
  const path = usePathname();
  const router = useRouter();

  const logoutHandler = () => {
    Swal.fire({
      title: "آیا از خروج از حساب خود اطمینان دارید؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "آره",
      cancelButtonText: "خیر",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch("/api/auth/signout", {
          method: "POST",
        });
        if (res.status === 200) {
          Swal.fire({
            title: "با موفقیت از اکانت خود خارج شدید",
            icon: "success",
            confirmButtonText: "ok",
          }).then((result) => {
            router.replace("/");
          });
        }
      }
    });
  };
  return (
    <>
      <div className="p-10 pb-2 flex items-center">
        {/* ---Avatar---- */}
        <div className="flex pl-5 ml-5 items-center border-l border-neutral-gray-3 shrink-0">
          <Image
            className="w-[90px] h-auto rounded-xl shadow-lg shadow-primary ml-5"
            src={"/images/icon/none-user.jpg"}
            width={150}
            height={150}
            alt="Avatar image"
          />
          <div className="flex flex-col ">
            <span className="text-color_text text-lg  font-bold">
              {username}
            </span>
            <span className="text-neutral-gray-7 text-sm  font-sans">
              2 هفته قبل
            </span>
          </div>
        </div>
        {/* ---Nav-Item-Icons--- */}
        {path.includes("/my-admin") ? (
          <div className="flex items-center w-full overflow-x-auto overflow-y-hidden">
            {/* ----dashboard--- */}
            <Link
              href={"/my-admin"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <FaCompass className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  active text-primary">پیشخوان</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* ----Order---- */}
            <Link
              href={"/my-admin/products"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <FaClipboardList className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  text-secondary">محصولات</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* ---users--- */}

            <Link
              href={"/my-admin/users"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <FaUsers className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  text-secondary">کاربران</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* ---comments--- */}
            <Link
              href={"/my-admin/comments"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <ChatBubbleLeftEllipsisIcon className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  text-secondary">کامنت‌ها</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* ---download--- */}
            <Link
              href={"/my-admin/tickets"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <TicketIcon className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm text-secondary">تیکت‌ها</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* -----Discount---- */}
            <Link
              href={"/my-admin/discounts"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <ReceiptPercentIcon className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm text-secondary">تخفیفات</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>

            {/* ---UserDetails--- */}
            <Link
              href={"/my-account/edit-account"}
              className="flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <FaUserAlt className="text-primary opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  text-secondary">جزئیات‌حساب</span>
            </Link>
            <div className="w-[1px] bg-neutral-gray-3 h-[90px] mx-6 shrink-0"></div>
            {/* ---Logout--- */}
            <span
              onClick={logoutHandler}
              className="cursor-pointer flex flex-col items-center justify-center w-[100px] text-center relative shrink-0 gap-2"
            >
              <span>
                <IoLogOut className="text-state-error-light opacity-70 w-8 h-8" />
              </span>
              <span className="text-sm  text-secondary">خروج</span>
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
}

export default ProfileNav;
