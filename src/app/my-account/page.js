import Layout from "@/src/components/layouts/UserPanelLayout";
import { toPersianDigits } from "@/src/utils/helpers";

import { authUser } from "@/src/utils/serverHelper";
import { CheckCircleIcon, ClipboardIcon, ClockIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

async function page() {
   const user = await authUser()
  if(!user){
    redirect("/login-register")
  }
  return (
    <Layout>
      {/* --------------------Content----------------- */}
      <div className="p-10">
        <div className="grid grid-cols-12 ">
          {/* Item-One */}
          <div className="lg:col-span-3 md:col-span-6 mb-4 px-6">
            <div className="border-2 border-dashed border-primary  hover:border-white transition-all duration-200 hover:bg-primary group relative flex items-center p-6 rounded-2xl">
              <ShoppingCartIcon className="w-7 h-7 text-primary font-bold group-hover:text-white" />
              <span className="text-color_text text-xl mr-5 ml-2 font-bold group-hover:text-white">
                {toPersianDigits("0")}
              </span>
              <span className="text-color_text text-sm group-hover:text-white">
                سبد خرید
              </span>
            </div>
          </div>
          {/* ---Item-Two--- */}
          <div className="lg:col-span-3 md:col-span-6 mb-4 px-6">
            <div className="border-2 border-dashed border-primary  hover:border-white transition-all duration-200 hover:bg-primary group relative flex items-center p-6 rounded-2xl">
              <CheckCircleIcon className="w-7 h-7 text-primary font-bold shrink-0 group-hover:text-white" />
              <span className="text-color_text text-xl mr-5 ml-2 font-bold group-hover:text-white">
                {toPersianDigits("0")}
              </span>
              <span className="text-color_text text-sm group-hover:text-white">
                سفارشات ‌تکمیل‌شده
              </span>
            </div>
          </div>
          {/* ---Item-Three--- */}
          <div className="lg:col-span-3 md:col-span-6 mb-4 px-6">
            <div className="border-2 border-dashed border-primary  hover:border-white transition-all duration-200 hover:bg-primary group relative flex items-center p-6 rounded-2xl">
              <ClockIcon className="w-7 h-7 text-primary font-bold shrink-0 group-hover:text-white" />
              <span className="text-color_text text-xl mr-5 ml-2 font-bold group-hover:text-white">
                {toPersianDigits("0")}
              </span>
              <span className="text-color_text text-sm group-hover:text-white">
                سفارشات در‌حال پردازش
              </span>
            </div>
          </div>
          {/* ---Item-Four--- */}
          <div className="lg:col-span-3 md:col-span-6 mb-4 px-6">
            <div className="border-2 border-dashed border-primary  hover:border-white transition-all duration-200 hover:bg-primary group relative flex items-center p-6 rounded-2xl">
              <ClipboardIcon className="w-7 h-7 text-primary font-bold shrink-0 group-hover:text-white" />
              <span className="text-color_text text-xl mr-5 ml-2 font-bold group-hover:text-white">
                {toPersianDigits("0")}
              </span>
              <span className="text-color_text text-sm group-hover:text-white">
                سفارشات در‌ دست‌بررسی
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* --- */}
      <div>
        <p>
          سلام<strong className="text-secondary">user_04971898</strong>){" "}
          <strong className="text-secondary">user_04971898</strong> نیستید؟{" "}
          <Link href={"/"} className="text-primary">
            خارج‌شوید
          </Link>
          )
        </p>

        <p className="font-sans">
          از طریق پیشخوان حساب کاربری‌تان، می‌توانید{" "}
          <Link
            className="text-primary"
            href="/my-account/orders"
          >
            سفارش‌های اخیرتان
          </Link>{" "}
          را مشاهده،{" "}
          <Link href="" className="text-primary">
            آدرس‌های حمل و نقل و صورتحساب‌تان
          </Link>{" "}
          را مدیریت و{" "}
          <Link
            className="text-primary"
            href="/my-account/edit-account"
          >
            جزییات حساب کاربری و کلمه عبور خود را ویرایش کنید
          </Link>
          .
        </p>
      </div>
    </Layout>
  );
}

export default page;
