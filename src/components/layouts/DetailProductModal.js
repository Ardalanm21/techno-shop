import { useCloseOnModal } from "@/src/hooks/useCloseOnModal";
import Portal from "@/src/utils/Portal";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function DetailProductModal({ isOpen, onClose }) {
  const contentRef = useCloseOnModal(isOpen, onClose);
  
  return (
    <Portal>
      <div
        onClick={onClose}
        className={`w-full h-full fixed top-0 right-0 bg-[#0006] z-[998] backdrop-blur-sm  ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div
          ref={contentRef}
          onClick={(e) => e.stopPropagation()}
          className={`w-[calc(100%-30px)] h-[calc(100%-100px)] lg:w-[992px] justify-between overflow-auto  flex flex-col lg:flex-row lg:max-h-[480px] fixed bg-white overflow-y-auto  bottom-0 right-0 left-0  m-auto z-[999] shadow-lg shadow-black/10 p-5 pb-0 lg:rounded-3xl transition-all duration-500  ${
            isOpen ? "opacity-100 visible top-0" : "opacity-0 invisible top-32"
          }`}
        >
          <div className="w-full relative h-full lg:w-[480px]  lg:overflow-hidden shrink-0">
            <Image
              src={"/images/offer/phone.jpg"}
              fill
              objectFit="contain"
              quality={100}
              alt="Phone Image"
            />
          </div>

          {/* -------------Detail-------- */}
          <div className="w-full lg:w-[calc(100%-480px)] h-full flex flex-col  p-4 lg:pb-24 relative">
            <span className="text-black text-2xl font-bold my-4 ">
              گوشی موبایل شیائومی مدل 14T Pro دو سیم کارت
            </span>
            <p className="text-state-success-light text-sm border-b border-state-success-light pb-2 mb-4">
              موجود است، هم اکنون می توانید سفارش دهید!
            </p>
            <p className="text-secondary/80 text-sm">
              صفحه‌نمایشی که توانایی نمایش 265 پیکسل در هر اینچ و نرخ بروزرسانی
              عالی 120 هرتز را دارد. در مجموع باید بگوییم که با صفحه‌نمایشی
              بسیار روان و با وضوح تصویر بسیار با‌کیفیتی رو‌به‌رو هستید. یکی از
              اصلی‌ت
            </p>
          </div>
          <div className="w-full p-3 bg-white border-t border-secondary/20 h-[100px] lg:w-[calc(100%-480px)] sticky lg:absolute bottom-0 left-0 flex flex-col justify-center px-4">
            <div className="flex items-end gap-3">
              <span>
                <bdi className="text-color_text font-bold text-lg">
                  {Number(55500000).toLocaleString("fa-IR")}
                </bdi>
                تومان
              </span>

              <span className="text-secondary/50">
                <del className=" font-bold text-sm">
                  {Number(58500000).toLocaleString("fa-IR")}
                </del>
                تومان
              </span>
            </div>
            {/* ------------View-Button------- */}
            <Link
              href={"/"}
              className="w-full mt-3 rounded-full items-center bg-primary flex justify-between py-2.5 px-4 hover:pl-2 hover:bg-neutral-gray-10 transition-all duration-200"
            >
              <span className="text-white font-bold">جزئیات‌بیشتر‌محصول</span>
              <ArrowLeftIcon className="text-white w-5 h-5 " />
            </Link>
          </div>
        </div>
      </div>
    </Portal>
  );
}

export default DetailProductModal;
