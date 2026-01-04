"use client";
import { showSwal, toPersianDigits } from "@/src/utils/helpers";
import { XMarkIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaFaceSadCry } from "react-icons/fa6";

function Content() {
  const [cart, setCart] = useState([]);
  const [discount, setDiscount] = useState("");
  const [percent, setPercent] = useState(0);

  //   const memory = product.details.find((item) => item.title === "memory");
  //   const ram = product.details.find((item) => item.title === "ram");

  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(localCart);
  }, []);

  const useDiscount = async () => {
    const res = await fetch(`/api/discounts`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code: discount }),
    });
    if (res.status === 404) {
      return showSwal("کد تخفیف وارد شده یافت نشد", "error", "فهمیدم");
    } else if (res.status === 422) {
      return showSwal("کد تخفیف وارد شده  منقضی شده", "error", "فهمیدم");
    } else if (res.status === 200) {
      const data = await res.json();
      setPercent(data.percent);

      return showSwal("کد تخفیف اعمال شد", "success", "برگشت به سبد");
    }
  };

  const removeProduct = () => {};

  const calcPrice = () => {
    let totalPrice = 0;
    totalPrice = cart.reduce(
      (prev, current) => prev + current.price * current.count,
      0
    );
    return totalPrice;
  };

  return (
    <div className="grid grid-cols-12 p-4 lg:p-10 shadow-[0px_0px_30px] shadow-black/10 bg-white rounded-xl">
      {cart.length ? (
        <>
          <div className="lg:col-span-8 col-span-12 lg:pl-12">
            <table>
              <thead className="hidden lg:block">
                <tr>
                  <th className="min-w-[100px] py-2 pl-4 "></th>
                  <th className="min-w-[100px] py-2 pl-4 text-xs text-secondary">
                    محصول
                  </th>
                  <th className="w-full  py-2 pl-4"></th>
                  <th className="min-w-[100px] py-2 pl-4 text-xs text-secondary">
                    مجموع
                  </th>
                </tr>
              </thead>
              <tbody className="lg:border-t lg:border-neutral-gray-5 w-full">
                {cart.map((item) => (
                  <tr className="p-3 hover:shadow-[0_0_30px] hover:shadow-black/15 transition-all duration-300 grid grid-cols-[80px_132px]">
                    
                    <td className="py-6 pl-4 align-top col-start-1 row-start-1">
                      <Link href={"/product"}>
                        <Image
                          src={item.image}
                          width={84}
                          height={84}
                          alt="product image"
                        />
                      </Link>
                    </td>
                    <td className="lg:py-6 lg:pr-4  col-start-2 col-end-4 row-start-1">
                      {/* ---name--- */}
                      <Link
                        href={"/product"}
                        className="text-black text-lg mb-3 font-semibold"
                      >
                        {item.name}
                      </Link>
                      {/* ---Price--- */}
                      <div className="flex items-center gap-1 mt-3">
                        {/* <del className="text-neutral-gray-7 text-sm font-light">
                      {toPersianDigits(42000000)}تومان
                    </del> */}
                        <span className="text-neutral-gray-10 text-lg font-normal">
                          {toPersianDigits(item.price)}تومان
                        </span>
                      </div>
                      {/* ---detail--- */}
                      <div className="mb-2">
                        <ul className=" pr-3">
                          <li className="text-xs flex list-decimal text-black/50 items-center py-1">
                            <span className="text-neutral-gray-10">رنگ</span>:
                            مشکی
                          </li>
                          <li className="hidden lg:flex text-xs  list-decimal text-black/50 items-center py-1">
                            <span className="text-neutral-gray-10">رم</span>:
                            8گیگابایت
                          </li>
                          <li className="hidden text-xs lg:flex list-decimal text-black/50 items-center py-1">
                            <span className="text-neutral-gray-10">حافظه</span>:
                            256گیگابایت
                          </li>
                        </ul>
                      </div>
                      {/* ---count--- */}
                      <div className="flex p-1 border border-neutral-500 w-28">
                        <button className="text-gray-500">+</button>
                        <input
                          defaultValue={1}
                          value={item.count}
                          type="text"
                          className="outline-none w-full text-center text-secondary p-1"
                        />
                        <button className="text-gray-500">-</button>
                      </div>
                    </td>
                    <td className="py-6 px-4  align-middle row-start-1">
                      <span className="text-state-error text-lg font-bold">
                        {toPersianDigits(item.price * item.count)}تومان
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="lg:col-span-4 col-span-12">
            <table className="w-full">
              <thead className="hidden lg:block">
                <tr>
                  <th className=" py-2 pl-4 text-xs text-secondary text-start">
                    جمع‌کل‌سبد‌خرید
                  </th>
                </tr>
              </thead>
              <tbody className="border-t border-neutral-gray-5 w-full">
                <tr>
                  <td className="flex flex-col my-4">
                    <h3 className="text-neutral-gray-7 mb-4">
                      اضافه کردن کوپن‌های تخفیف
                    </h3>
                    <div className="flex items-center gap-1">
                      <input
                        className="outline-none border border-secondary text-secondary rounded-lg py-3 px-2 w-full"
                        type="text"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                      />
                      <button
                        onClick={useDiscount}
                        className="bg-primary px-4 rounded-lg whitespace-nowrap h-full text-white py-3"
                      >
                        اعمال کردن
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-t border-neutral-gray-5 w-full ">
                  <div className="w-full flex justify-between items-center my-4">
                    <span className="text-neutral-gray-8">جمع جزء</span>
                    <span className="text-neutral-gray-8">
                      {toPersianDigits(41200000)}تومان
                    </span>
                  </div>
                  <div className="w-full flex justify-between items-center my-4">
                    <span className="text-neutral-gray-8">نرخ‌ثابت</span>
                    <span className="text-neutral-gray-8">
                      {toPersianDigits(45000)}تومان
                    </span>
                  </div>
                </tr>
                <tr className="border-t border-neutral-gray-5 w-full">
                  <div className="flex justify-between py-4">
                    <span className="text-secondary text-xl">مجموع‌تقریبی</span>
                    <span className="text-xl text-state-error-light">
                      {toPersianDigits(
                        calcPrice() - (calcPrice() * percent) / 100
                      )}
                      تومان
                    </span>
                  </div>
                </tr>
                <tr>
                  <Link href={"/checkout"}>
                    <button className="bg-primary text-white rounded-lg w-full px-4 py-3">
                      رفتن‌به‌صفحه‌پرداخت
                    </button>
                  </Link>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="flex justify-center items-center col-span-12 flex-col gap-4">
          <FaFaceSadCry className="size-20 text-primary" />
          <h2 className="text-2xl">سبد خریدتان در حال حاضر خالی است!</h2>
          <button className="rounded-lg bg-primary text-white p-3 px-6">
            بازگشت به فروشگاه
          </button>
        </div>
      )}
    </div>
  );
}

export default Content;
