import { ChevronDownIcon, ChevronLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React from "react";

function Megamenu() {
  const menu = [
    {
      title: "کامپیوتر",
      submenu: [
        {
          title: "مانیتور",
          submenu: [
            "مانیتور‌ ال‌جی",
            "مانیتور‌ ام‌اس‌آی",
            "مانیتور‌ ایسر",
            "مانیتور‌ ایسوس",
            "مانیتور‌ جی‌پلاس",
            "مانیتور‌ سامسونگ",
          ],
        },
        {
          title: "قطعات‌کامپیوتر",
          submenu: [
            "پردازندهCPU",
            "خنک‌ کننده‌پردازنده",
            "کیس‌کامپسوتر",
            "کارت‌شبکه",
            "کارت‌گرافیک",
            "پاور و منبع‌تغذیه",
            "مادربرد",
            "رم‌",
          ],
        },
        {
          title: "لوازم‌جانبی کامپیوتر",
          submenu: [
            "ست ماوس و کیبورد",
            "ماوس",
            "ماوس‌گیمینگ",
            "ماوس‌پد",
            "کیبورد",
          ],
        },
        {
          title: "کیس‌اسمبل‌شده",
          submenu: [
            "سیستم‌اداری",
            "سیستم‌گیمینگ",
            "مینیpc"
          ],
        },
        {
          title: "ماشین‌های‌اداری",
          submenu: [
            "کارتریج",
            "کاغذ",
            "لوازم‌جانبی‌پرینتر",
            "اسکنر",
            "بارکد‌خوان",
            "پرینتر",
          ],
        },
      ],
    },
  ];
  return (
    <>
      {" "}
      {menu.map((item) => (
        <div
          key={item.title}
          className="relative hover:cursor-pointer group w-fit h-fit"
        >
          <li className=" text-color_text flex items-end gap-1">
            {item.title}{" "}
            <ChevronDownIcon className="-mr-1 size-5 text-gray-400 group-hover:rotate-180 transition-all duration-50 ease-in" />
          </li>

          <ul className="sub-menu flex z-10 absolute top-6 bg-white invisible group-hover:visible  p-2 rounded-lg shadow-md shadow-[#0000001f] w-[900px] overflow-x-auto">
            {/* -------Sub-Menu-1----------- */}

            {item.submenu.map((item, index) => (
              <li
                key={index}
                className="relative  inline-block group/item  rounded-md hover:text-primary transition-rotate duration-50 ease-in-out text-color_text text-sm p-2  w-1/4 shrink-0 pr-4"
              >
                <Link
                  className="relative flex items-center text-color_text  before:w-1 before:h-4 before:bg-primary before:static before:ml-2 before:content-[''] before:inline-block before:right-0 hover:text-primary"
                  href={"/"}
                >
                  {item.title}
                </Link>

                {/* --------SubMenu-Item------- */}
                <ul className="py-2 mt-1">
                  {item.submenu.map((item, index) => (
                    <li
                      key={index}
                      className="relative px-3 py-2 overflow-hidden text-sm font-sans text-color_text  hover:text-primary cursor-pointer rounded-md transition-colors hover:block duration-200 before:content-[''] before:absolute before:inset-0 before:bg-primary_hover before:scale-x-0 before:origin-right before:-z-10  before:transition-transform before:duration-500 hover:before:scale-x-100"
                    >
                      <Link href={"/"}>{item}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default Megamenu;
