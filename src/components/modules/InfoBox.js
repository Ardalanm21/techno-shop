import { toPersianDigits } from "@/src/utils/helpers";
import React from "react";

function InfoBox({title, icon, count}) {
  return (
    <div className="lg:col-span-3 md:col-span-6 mb-4 px-6">
      <div className="border-2 border-dashed border-primary  hover:border-white transition-all duration-200 hover:bg-primary group relative flex items-center p-6 rounded-2xl">

        {icon}
        <span className="text-color_text text-xl mr-5 ml-2 font-bold group-hover:text-white">
          {toPersianDigits(count)}
        </span>
        <span className="text-color_text text-sm group-hover:text-white">
          {title}
        </span>
      </div>
    </div>
  );
}

export default InfoBox;
