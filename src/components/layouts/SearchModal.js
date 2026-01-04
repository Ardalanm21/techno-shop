
import { useCloseOnModal } from "@/src/hooks/useCloseOnModal";
import Portal from "@/src/utils/Portal";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useRef } from "react";

function SearchModal({ isOpen, onClose }) {
  const contentRef= useCloseOnModal(isOpen, onClose)
  if (!isOpen) return null
  return (
    <>
      <Portal>
        <div
          data-aos="fade-down"
          onClick={onClose}
          className={`w-full h-full fixed top-0 right-0 bg-[#0006] z-[998] backdrop-blur-sm  ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <div
          ref={contentRef}
            onClick={(e) => e.stopPropagation()}
            className={`w-full h-full lg:w-[800px] lg:h-[500px] flex flex-col fixed bg-white bottom-0 right-0 left-0  m-auto z-[999] shadow-lg shadow-black/10 p-5 lg:rounded-3xl transition-all duration-500  ${
              isOpen
                ? "opacity-100 visible top-0"
                : "opacity-0 invisible top-32"
            }`}
          >
            {/* --------Top-Search------- */}
            <div className="w-full flex items-center justify-between pb-3 border-b border-secondary/20">
              <h2 className="text-xl text-color_text font-bold">
                جستجو در سایت
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-link_hover hover:bg-state-error-bg group transition-all duration-200"
              >
                <XMarkIcon className="w-5 h-5 text-primary group-hover:text-state-error-light" />
              </button>
            </div>
            {/* ----------Middle-Search */}
            <form action="#" className="my-8">
              <div className="w-full flex justify-between items-center rounded-lg gap-3">
                <input
                  className="outline-none w-full p-3 border-2 border-secondary/30 focus:border-2 focus:border-primary rounded-lg"
                  type="search"
                  placeholder="امروز دنبال چی‌میگردی؟"
                />
                <MagnifyingGlassIcon className="w-6 h-6 text-color_text" />
              </div>
            </form>
          </div>
        </div>
      </Portal>
    </>
  );
}

export default SearchModal;
