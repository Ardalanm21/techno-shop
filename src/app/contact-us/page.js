import { toPersianDigits } from "@/src/utils/helpers";
import {
  ClockIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Map from "@/src/components/templates/Contact-us/Map";
import Form from "@/src/components/templates/Contact-us/Form";

function ContactUs() {
  return (
    <main>
      <div className="container lg:my-12">
        <div className="grid grid-cols-12 lg:mt-12 gap-6">
          <div className="col-span-12 lg:col-span-6 px-3 order-2 lg:order-1 mt-12">
            <div className="mt-40 bg-white rounded-2xl p-4 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
              <div className="mx-5 -mt-[200px] w-[calc(100%-40px)]">
                <Image
                  className="block w-full h-auto mb-12 rounded-2xl shadow-[-10px_3px_30px_rgba(232,162,13,0.5)]"
                  src={"/images/contact-us.webp"}
                  width={450}
                  height={250}
                />
                <div className="flex flex-col">
                  {/* ---Info--- */}
                  <div className="grid grid-cols-12 ">
                    <div className="col-span-12 lg:col-span-6 mb-6 px-3">
                      <div className="flex items-start justify-start group">
                        <div className="w-[60px] h-[60px] rounded-2xl border border-primary flex justify-center items-center  group-hover:bg-primary transition-all duration-200 ml-2.5">
                          <PhoneIcon className="w-6 h-6 text-primary group-hover:text-white transition-all duration-200" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-gray-7 font-sans text-sm">
                            تلفن تماس
                          </span>
                          <span className="text-color_text group-hover:text-primary text-nowrap text-sm">
                            {toPersianDigits("021-11111")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 mb-6 px-3">
                      <div className="flex items-start justify-start group">
                        <div className="w-[60px] h-[60px] rounded-2xl border border-primary flex justify-center items-center  group-hover:bg-primary transition-all duration-200 ml-2.5">
                          <EnvelopeIcon className="w-6 h-6 text-primary group-hover:text-white transition-all duration-200" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-gray-7 font-sans text-sm">
                            ایمیل
                          </span>
                          <span className="text-color_text group-hover:text-primary text-nowrap text-sm">
                            info@yourmail.com
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 mb-6 px-3">
                      <div className="flex items-start justify-start group">
                        <div className="w-[60px] h-[60px] rounded-2xl border border-primary flex justify-center items-center  group-hover:bg-primary transition-all duration-200 ml-2.5">
                          <MapPinIcon className="w-6 h-6 text-primary group-hover:text-white transition-all duration-200" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-gray-7 font-sans text-sm">
                            آدرس دفتر
                          </span>
                          <span className="text-color_text group-hover:text-primary text-nowrap text-sm">
                            تهران، آزادی، کوچه اول
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 mb-6 px-3">
                      <div className="flex items-start justify-start group">
                        <div className="w-[60px] h-[60px] rounded-2xl border border-primary flex justify-center items-center  group-hover:bg-primary transition-all duration-200 ml-2.5">
                          <ClockIcon className="w-6 h-6 text-primary group-hover:text-white transition-all duration-200" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-gray-7 font-sans text-sm">
                            ساعات کاری
                          </span>
                          <span className="text-color_text group-hover:text-primary text-nowrap text-sm">
                            8 صبح الی 16 بعدازظهر
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* ----Map---- */}
                  <div className="relative ">
                    <Map
                      position={[35.6997, 51.337]}
                      center={[35.6997, 51.337]}
                    >
                      <div className="flex flex-col p-2 items-start">
                        <p className="text-color_text">Azadi Square</p>
                        <Link
                          className="underline text-xs mt-2 text-blue-500"
                          href="/about-us"
                        >
                          درباره فروشگاه
                        </Link>
                      </div>
                    </Map>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 px-3 order-1 lg:order-2">
            {/* ---Page-Title--- */}
            <div className="flex items-start justify-start pt-5 mt-5">
              <div className="lg:size-[90px] size-[75px] bg-link_hover flex items-center justify-center rounded-2xl ml-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-7 text-primary"
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <h1 className="font-black text-primary my-2.5 text-3xl">
                  تماس‌با‌ما
                </h1>
                <p className="text-color_text text-sm">راه های ارتباط با ما</p>
              </div>
            </div>
            {/* ---Form--- */}
            <Form />
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactUs;
