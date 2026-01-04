import {
  faInstagram,
  faLinkedinIn,
  faTelegram,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocation,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Footer() {
  const links = [
    {
      id: 1,
      title: "دسترسی سریع",
      content: ["فروشگاه", "تماس با ما", "وبلاگ", "درباره ما", "سبد خرید"],
    },
    {
      id: 2,
      title: "خدمات مشتریان",
      content: [
        "سوالات متداول",
        "شرایط تحویل کالا",
        "نحوه ثبت سفارش",
        "نحوه ارسال سفارش",
        "قوانین مرجوعی کالا",
      ],
    },
    {
      id: 3,
      title: "دسته محصولات",
      content: [
        "موبایل",
        "لپ‌تاپ و تبلت",
        "کامپیوتر و ماشین اداری",
        "هدفون و هندزفری",
        "ساعت و بند هوشمند",
      ],
    },
  ];
  return (
    <footer className="bg-secondary rounded-t-3xl w-full mt-20 pt-10">
      <div className="container mx-auto">
        <div className="flex flex-col">
          {/* -------Top-Footer------- */}
          <div className="grid grid-cols-12 mb-5 gap-4">
            <div className="col-span-12 md:col-span-8">
              <div className="flex flex-col md:flex-row items-center">
                <Link href={"/"}>
                  <Image
                    src={"/images/logo_white.webp"}
                    width={140}
                    height={62}
                    className="opacity-50 w-36 h-auto hover:opacity-100 transition-opacity duration-500"
                    alt="Logo Image"
                  />
                </Link>
                <span className="mx-6 bg-white opacity-20 w-[1px] h-12 rotate-90 md:rotate-0 md:my-6 md:mx-0"></span>
                <p className="text-sm text-white font-light [line-height:28px] text-center md:text-start">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                  با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است.
                </p>
              </div>
            </div>

            {/* ------Social-Media-------- */}
            <div className="col-span-12 md:col-span-4">
              <ul className="flex items-center justify-center md:justify-start">
                <Link href={"/"}>
                  <li className="w-11 h-11 flex justify-center items-center rounded-lg m-2.5 bg-[#e8a20d1a] p-1 border border-primary hover:bg-primary_hover transition-all duration-200">
                    <FontAwesomeIcon
                      icon={faInstagram}
                      className="text-primary w-5 h-5"
                    />
                  </li>
                </Link>
                <Link href={"/"}>
                  <li className="w-11 h-11 flex justify-center items-center rounded-lg m-2.5 bg-[#e8a20d1a] p-1 border border-primary hover:bg-primary_hover transition-all duration-200">
                    <FontAwesomeIcon
                      icon={faTelegram}
                      className="text-primary w-5 h-5"
                    />
                  </li>
                </Link>
                <Link href={"/"}>
                  <li className="w-11 h-11 flex justify-center items-center rounded-lg m-2.5 bg-[#e8a20d1a] p-1 border border-primary hover:bg-primary_hover transition-all duration-200">
                    <FontAwesomeIcon
                      icon={faWhatsapp}
                      className="text-primary w-5 h-5"
                    />
                  </li>
                </Link>
                <Link href={"/"}>
                  <li className="w-11 h-11 flex justify-center items-center rounded-lg m-2.5 bg-[#e8a20d1a] p-1 border border-primary hover:bg-primary_hover transition-all duration-200">
                    <FontAwesomeIcon
                      icon={faXTwitter}
                      className="text-primary w-5 h-5"
                    />
                  </li>
                </Link>
                <Link href={"/"}>
                  <li className="w-11 h-11 flex justify-center items-center rounded-lg m-2.5 bg-[#e8a20d1a] p-1 border border-primary hover:bg-primary_hover transition-all duration-200">
                    <FontAwesomeIcon
                      icon={faLinkedinIn}
                      className="text-primary w-5 h-5"
                    />
                  </li>
                </Link>
              </ul>
            </div>
          </div>
          {/* --------Middle-Foter---------- */}
          <div className="grid grid-cols-12 gap-4 md:gap-0 mt-6 md:mt-0">
            <div className="col-span-12 lg:col-span-3">
              {/* --------Contact-Info----- */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[#e8a20d1a] me-3">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="w-6 h-6 text-primary"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white opacity-70 mb-1.5 text-sm">
                      تلفن پشتیبانی
                    </span>
                    <span className="text-white">021956262</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[#e8a20d1a] me-3">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="w-6 h-6 text-primary"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white opacity-70 mb-1.5 text-sm">
                      ارسال ایمیل
                    </span>
                    <span className="text-white">info@admin.com</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-[#e8a20d1a] me-3">
                    <FontAwesomeIcon
                      icon={faLocation}
                      className="w-6 h-6 text-primary"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white opacity-70 mb-1.5 text-sm">
                      آدرس
                    </span>
                    <span className="text-white text-sm">
                      تهران شهرک بهار خیابان لاجوردی کوچه خیام{" "}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {links.map((item, idx) => (
              <div key={idx} className="col-span-6 lg:col-span-2">
                <div className="px-6 flex flex-col">
                  <h5 className="text-lg text-primary font-bold mb-4">
                    {item.title}
                  </h5>
                  <ul className="">
                    {item.content.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          href={"/"}
                          className="py-1 text-white text-opacity-50 group flex items-center "
                        >
                          <ArrowLeftIcon className="w-4 h-4  group-hover:text-primary  transition-all duration-200" />
                          <span className="text-sm ms-1 group-hover:text-white group-hover:ms-1.5 transition-all duration-200 ">
                            {link}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="col-span-6 lg:col-span-3">
              <div className="px-6 flex flex-col">
                <h5 className="text-lg text-primary font-bold mb-4">مجوزها</h5>
                <div className="flex gap-2 flex-wrap">
                  <Image
                    src={"/images/enamad.png"}
                    width={110}
                    height={110}
                    alt="Enamad Logo"
                  />
                  <Image
                    src={"/images/enamad.png"}
                    width={110}
                    height={110}
                    alt="Enamad Logo"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* ----------Footer-CopyRight---------- */}
          <div className="flex items-center justify-center p-4 mt-20 mx-auto rounded-t-3xl bg-primary lg:w-[700px]">
            <span className="text-white ">
              کلیه حقوق متعلق به جیاواز میباشد.{" "}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
