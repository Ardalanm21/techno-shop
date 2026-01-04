import { ChevronDownIcon, ChevronLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React from "react";

function Dropdown() {
  const menu = [
    {
      title: "موبایل",
      
      submenu: [
        {
          
          title: "گوشی موبایل",
          submenu: [
            "گوشی سامسونگ",
            "گوشی اپل",
            "گوشی هواوی",
            "گوشی ریلمی",
            "گوشی آنر",
            "گوشی نوکیا",
          ],
        },
        {
          
          title: "پاور بانک",
          submenu: [
            "پاوربانک انکر",
            "پاوربانک باسئوس",
            "پاوربانک پرووان",
            "پاوربانک تسکو",
          ],
        },
        {
          
          title: "لوازم جانبی موبایل",
          submenu: [
            "قاب و کیف گوشی",
            "گلس گوشی",
            "شارژر گوشی",
            "کارت حافظه",
            "دانگل بلوتوثی",
          ],
        },
        {
          
          title: "قطعات موبایل",
          submenu: [
            "باتری گوشی",
            "برد اصلی",
            "تاچ ال سی دی",
            "دوربین اصلی",
            "دوربین سلفی",
            "حسگر اثرانگشت",
          ],
        },
      ],
    },

   
    {
      title: "صفحات",
      submenu: [
        { title: "فروشگاه" , link:"shop"},
        { title: "تماس با ما", link:"contact-us" },
        { title: "صفحه 404", link:"not-found" },
        { title: "صفحه پرداخت", link:"checkout" },
      ],
    },
  ];
  return (
    <>
      {" "}
      {menu.map((item) => (
        <div
          key={item.title}
          className="relative hover:cursor-pointer group hover:border-b-2 border-primary w-fit h-fit"
        >
          <li className=" text-color_text flex items-end gap-1">
            {item.title}{" "}
            <ChevronDownIcon className="-mr-1 size-5 text-gray-400 group-hover:rotate-180 transition-all duration-50 ease-in" />
          </li>

          <ul className="sub-menu z-10 absolute top-6 bg-white invisible group-hover:visible w-52 p-2 rounded-lg shadow-md shadow-[#0000001f]">
            {/* -------Sub-Menu-1----------- */}

            {item.submenu &&
              item.submenu.map((item, index) => (
                <li
                  key={index}
                  className="relative flex justify-between group/item hover:bg-primary_hover rounded-md hover:text-primary transition-rotate duration-50 ease-in-out text-color_text text-sm p-2  w-full"
                >
                  <Link className=" 2 " href={item.link ? item.link : "shop"}>
                    {item.title}
                  </Link>
                  {item.submenu && (
                    <ChevronLeftIcon className="-mr-1 size-5 text-gray-400 group-hover/item:rotate-180 group-hover/item:text-primary transition-[background-color,transform] duration-50 ease-in" />
                  )}

                  {/* --------SubMenu-Item------- */}
                  {item.submenu && (
                    <div className="absolute top-0 right-full ml-1 w-52 opacity-0 invisible scale-95 group-hover/item:opacity-100 group-hover/item:visible group-hover/item:scale-100 transform transition-all duration-50 origin-top-left bg-white border border-gray-200 rounded-lg shadow-lg">
                      <ul className="py-2">
                        {item.submenu.map((item, index) => (
                          <li
                            key={index}
                            className="px-4 py-2 text-color_text hover:bg-primary_hover hover:text-primary cursor-pointer"
                          >
                            <Link href={"/"}>{item}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default Dropdown;
