"use client";
import React, { useEffect, useState } from "react";
import OrderForm from "./OrderForm";
import { toPersianDigits } from "@/src/utils/helpers";
import { XMarkIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

const Content = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(localCart);
  }, []);

  return (
    <div className="p-10 shadow-[0px_0px_30px] shadow-black/10 bg-white rounded-xl">
      <div className="grid grid-cols-12">
        {/* -----Form----- */}
        <div className="col-span-12 lg:col-span-8 lg:pl-10">
          <h3 className="text-black text-2xl mt-6 mb-3">
            صورت حساب و حمل و نقل
          </h3>
          <OrderForm />
        </div>
        {/* ------Factor------ */}
        <div className="col-span-12 lg:col-span-4">
          <h3 className="text-black text-2xl mt-6 mb-3">سفارش شما</h3>
          <table className="border border-black/10 text-right mb-6 rounded-md w-full">
            <thead>
              <tr>
                <th className="font-bold py-2 px-3">محصول</th>
                <th className="font-bold py-2 px-3">جمع جزء</th>
              </tr>
            </thead>
            <tbody className="border-t border-black/10">
              {cart.length &&
                cart.map((item) => (
                  <tr>
                    <td className="product_name py-2 px-3 text-right">
                      {item.name}{" "}
                      <b className="text-state-error-light flex items-center">
                        <XMarkIcon className="size-4" />
                        {item.count}
                      </b>
                    </td>
                    <td className="product_price py-2 px-3">
                      {toPersianDigits(item.price )}
                      <small className="mr-1">تومان</small>
                    </td>
                  </tr>
                ))}
            </tbody>
            <tfoot className="border-t border-black/10">
              <tr>
                <td className=" py-2 px-3 ">حمل و نقل</td>
                <td className="flex flex-col  py-2 px-3">
                  <span className="">نرخ‌ثابت:</span>
                  <span>
                    <bdi className="flex items-center">
                      {toPersianDigits(45000)}
                      <small className="mr-1">تومان</small>
                    </bdi>
                  </span>
                </td>
              </tr>
              <tr className="border-t border-black/10">
                <td className=" py-2 px-3">مجموع</td>
                <td className="py-2 px-3 flex text-state-error-light items-center">
                  {toPersianDigits(
                    cart.map((item) => item.price * item.count + 45000)
                  )}{" "}
                  <small className="mr-1">تومان</small>
                </td>
              </tr>
            </tfoot>
          </table>
          {/* ----Payment---- */}
          <div className="flex flex-col bg-primary_hover rounded-md">
            <div className="p-4 text-right">
              <span>پرداخت هنگام دریافت</span>
              <div className="p-4 my-4 bg-link_hover rounded-md text-sm">
                پرداخت نقدی پس از تحویل
              </div>
            </div>
            <div className="p-4 border-t border-black/10">
              <p className="font-normal">
                اطلاعات شخصی شما برای پردازش سفارش شما، پشتیبانی از تجربه شما در
                سراسر این وب سایت و برای اهدافی که در{" "}
                <Link href={"/"} className="text-primary">
                  سیاست حفظ حریم خصوصی
                </Link>{" "}
                ذکر شده است استفاده می شود.
              </p>
            </div>
            <div className="p-4 w-full">
              <button className="w-full bg-primary text-white rounded-lg p-4 py-2 shadow-[0px_5px_10px] shadow-primary/50">
                ثبت‌سفارش
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;
