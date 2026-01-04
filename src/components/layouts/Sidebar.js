import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Bars3CenterLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  UserIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiscord,
  faInstagram,
  faTelegram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

function Sidebar() {
  const [open, setOpen] = useState(false);
  const [stack, setStack] = useState(["main"]);

  const menus = {
    main: [
      { id: "mobile", label: "موبایل" },
      { id: "computer", label: "کامپیوتر" },
      { id: "headphones", label: "هدفون و هندزفری" },
      { id: "pages", label: "صفحات" },
    ],
    mobile: [
      { id: "shiaomi", label: "گوشی شیائومی" },
      { id: "samsung", label: "گوشی سامسونگ" },
      { id: "apple", label: "گوشی اپل" },
      { id: "huwai", label: "گوشی هواوی" },
      { id: "nokia", label: "گوشی نوکیا" },
      { id: "google", label: "گوشی گوگل" },
    ],
    computer: [
      { id: "monitor", label: "مانیتور" },
      { id: "parts", label: "قطعات" },
      { id: "3", label: "لوازم جانبی" },
      { id: "case", label: "کیس اسمبل شده" },
    ],
    headphones: [
      { id: "headphone", label: "هدفون" },
      { id: "handsferi", label: "هندزفری" },
      { id: "headset", label: "هدست" },
    ],
    pages: [
      { id: "shop", label: "فروشگاه" },
      { id: "contact-us", label: "تماس با ما" },
      { id: "not-found", label: "صفحه 404" },
      { id: "checkout", label: "صفحه پرداخت" },
    ],
  };

  const currentMenu = stack[stack.length - 1];

  const goBack = () => {
    if (stack.length > 1) setStack(stack.slice(0, -1));
  };

  const openMenu = (id) => {
    if (menus[id]) {
      setStack([...stack, id]);
    } else alert("باز کردن: " + id);
  };

  return (
    <div>
      <button className="flex lg:hidden" onClick={() => setOpen(true)}>
        <Bars3CenterLeftIcon className="size-6 mr-1" />
      </button>

      <Transition show={open}>
        <Dialog onClose={setOpen} className="relative z-50">
          {/* بک‌دراپ */}
          <TransitionChild
            enter="transition-opacity ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <DialogBackdrop className="fixed inset-0 bg-gray-500/75" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-5 top-10 bottom-10 flex w-80 pl-10 sm:pl-16">
                {/* پنل */}
                <TransitionChild
                  enter="transform transition ease-in-out duration-300"
                  enterFrom="translate-x-full"
                  enterTo="translate-x-0"
                  leave="transform transition ease-in-out duration-300"
                  leaveFrom="translate-x-0"
                  leaveTo="translate-x-full"
                >
                  <DialogPanel className="pointer-events-auto relative w-screen max-w-md">
                    {/* دکمه بستن */}
                    <div className="absolute top-0 left-0 -ml-8 flex pt-4 pr-2 sm:-ml-10 sm:pr-4">
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="relative rounded-md text-gray-300 hover:text-white focus:outline-none"
                      >
                        <span className="absolute -inset-2.5" />
                        <span className="sr-only">Close panel</span>
                        <XMarkIcon aria-hidden="true" className="size-6" />
                      </button>
                    </div>

                    {/* محتوای پنل */}
                    <div className="relative flex h-full flex-col overflow-y-auto bg-[#FFFCF5] py-6 pb-0 shadow-xl rounded-xl">
                      <div className="px-4 sm:px-6">
                        <DialogTitle className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 h-14 text-base bg-gradient-to-tr from-primary to-secondary   font-semibold text-gray-900">
                          {stack.length > 1 ? (
                            <>
                              <button
                                onClick={goBack}
                                className=" text-sm bg-secondary text-white p-2 rounded-2xl"
                              >
                                <ChevronRightIcon className="w-6 h-6" />
                              </button>
                              <span className="text-white text-sm">
                                {currentMenu}
                              </span>
                              <div className="bg-primary w-8 h-8 p-2 flex items-center justify-center rounded-lg">
                                <Link href={"/login-register"}>
                                  <UserIcon className="w-6 h-6 text-white" />
                                </Link>
                              </div>
                            </>
                          ) : (
                            <>
                              <Image
                                src={"/images/logo.webp"}
                                width={100}
                                height={45}
                                alt="Logo Image"
                              />
                              <div className="bg-primary w-8 h-8 p-2 flex items-center justify-center rounded-lg">
                                <Link href={"/"}>
                                  <UserIcon className="w-6 h-6 text-white" />
                                </Link>
                              </div>
                            </>
                          )}
                        </DialogTitle>
                      </div>
                      <div className="relative mt-6 flex-1 px-4 sm:px-6">
                        {/* Your content */}
                        <ul className="py-4">
                          <li className="py-3 group cursor-pointer border-b border-secondary/10">
                            <Link
                              href={"/"}
                              className="text-sm group-hover:text-primary"
                            >
                              خانه
                            </Link>
                          </li>
                          <AnimatePresence mode="wait">
                            <motion.ul
                              key={currentMenu}
                              initial={{ x: 200, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              exit={{ x: -200, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="w-full"
                            >
                              {menus[currentMenu].map((item) => (
                                <motion.li
                                  key={item.id}
                                  className="  py-3 group cursor-pointer group-hover:text-primary border-b border-secondary/10 flex justify-between"
                                  whileHover={{ scale: 1.05 }}
                                  onClick={() => openMenu(item.id)}
                                >
                                  <Link className="text-sm group" href={item.id === "shop" && "shop" || item.id === "contact-us" && "contact-us" || item.id === "not-found" && "not-found" || item.id === "checkout" && "checkout" || "shop"}>
                                    {item.label}
                                  </Link>
                                  <ChevronLeftIcon className="w-5 h-5" />
                                </motion.li>
                              ))}
                            </motion.ul>
                          </AnimatePresence>
                        </ul>
                        {/* ----------Footer-Content----------- */}
                        <div className="gap-3 justify-center   flex items-center px-5 h-14 border-t border-primary/30   ">
                          <Link
                            href={"/"}
                            className="w-8 h-8 bg-white rounded-md shadow-sm flex justify-center items-center shadow-primary "
                          >
                            <FontAwesomeIcon
                              icon={faInstagram}
                              className="w-4 h-4 text-primary"
                            />
                          </Link>
                          <Link
                            href={"/"}
                            className="w-8 h-8 bg-white rounded-md shadow-sm flex justify-center items-center shadow-primary "
                          >
                            <FontAwesomeIcon
                              icon={faTelegram}
                              className="w-4 h-4 text-primary"
                            />
                          </Link>
                          <Link
                            href={"/"}
                            className="w-8 h-8 bg-white rounded-md shadow-sm flex justify-center items-center shadow-primary "
                          >
                            <FontAwesomeIcon
                              icon={faTwitter}
                              className="w-4 h-4 text-primary"
                            />
                          </Link>
                          <Link
                            href={"/"}
                            className="w-8 h-8 bg-white rounded-md shadow-sm flex justify-center items-center shadow-primary "
                          >
                            <FontAwesomeIcon
                              icon={faDiscord}
                              className="w-4 h-4 text-primary"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </DialogPanel>
                </TransitionChild>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}

export default Sidebar;
