import { ArrowLongLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React from "react";

function SectionTitle({title, link}) {
  return (
    <div className="flex-col lg:flex-row  flex visible justify-between items-start lg:items-center p-3 gap-2" >
      {/* ------Title----- */}
      <h5 className="px-3 border-s-4 border-primary text-3xl font-black text-secondary whitespace-nowrap">
        {title}
      </h5>
      {/* ------ */}
      <div className="py-4 w-full text-center">
        <span className="w-full border-t-4 border-primary border-dotted h-1 block mx-auto"></span>
      </div>

      <div >
        <Link href={"/"} className="hidden py-3 px-5 rounded-xl bg-secondary text-white lg:flex items-center gap-3 hover:bg-primary transition-all duration-200">
          <span className="text-sm  whitespace-nowrap">{link}</span>
          <ArrowLongLeftIcon className="w-5 h-5"/>
        </Link>
      </div>
    </div>
  );
}

export default SectionTitle;
