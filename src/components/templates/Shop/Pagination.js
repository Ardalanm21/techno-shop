import { ArrowLongLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React from "react";

function Pagination() {
  return (
    <>
      <div className="flex items-center justify-center pb-5">
        <ul className="flex gap-3">
          <li className="w-10 h-10 text-color_text flex justify-center items-center rounded-lg active bg-link_hover hover:bg-primary hover:text-white transition-all duration-150">
            <Link href={"/"}>{Number(1).toLocaleString("fa-IR")}</Link>
          </li>
          <li className="w-10 h-10 text-color_text flex justify-center items-center rounded-lg border border-primary hover:bg-primary hover:text-white transition-all duration-150">
            <Link href={"/"}>{Number(2).toLocaleString("fa-IR")}</Link>
          </li>
          <li className="w-10 h-10 flex justify-center items-center rounded-lg border border-primary hover:bg-primary hover:text-white transition-all duration-150 group">
            <Link href={"/"}><ArrowLongLeftIcon className="w-5 h-5 text-color_text group-hover:text-white"/></Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Pagination;
