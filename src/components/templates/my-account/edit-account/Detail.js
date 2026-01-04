import { CameraIcon } from "@heroicons/react/20/solid";
import React from "react";
import Form from "./Form";

function Detail() {
 


  return (
    <div className="w-full">
      <div className="flex flex-col mt-16">
        <label htmlFor="avatar" className="text-color_text mb-3 ">
          تصویر‌آواتار‌پروفایل
        </label>
        <div className="relative">
          <input type="file" name="" id="avatar-image" hidden />
          <label
            className="w-fit cursor-pointer gap-2 flex rounded-md items-start p-4 bg-[linear-gradient(135deg,#E8A20D_0%,#3C3C3C_100%)]"
            htmlFor="avatar-image"
          >
            <CameraIcon className="size-5 text-white" />
            <span className="text-white">انتخاب‌تصویر‌آواتار</span>
          </label>
        </div>
        <small className="text-secondary font-sans mt-4">
          یک تصویر با پسوندهای (JPG, PNG, GIF) و حداکثر حجم 2 مگابایت آپلود کنید
        </small>
      </div>
      {/* ---Form--- */}
      <Form />
    </div>
  );
}

export default Detail;
