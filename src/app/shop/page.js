
import TitlePage from "@/src/components/modules/TitlePage";
import Pagination from "@/src/components/templates/Shop/Pagination";
import PriceRangeSlider from "@/src/components/templates/Shop/PriceRangeSlider";
import ProductsShop from "@/src/components/templates/Shop/ProductsShop";
import React from "react";

function Shop() {
  return (
    <>
      <TitlePage page={"فروشگاه"} />
      {/* ------Content------ */}
      <div className="container">
        <div className="grid grid-cols-12 gap-3 my-4">
          {/* -------Filter----- */}
          <div className="relative col-span-12 md:col-span-6 lg:col-span-3 ">
            <div className="flex flex-col p-5 w-full bg-white rounded-3xl shadow-lg shadow-black/30 border-y-4 border-primary">
              <h5 className="w-fit text-color_text text-lg mb-5 font-bold py-1 border-b-2 border-primary border-dashed ">
                فیلتربراساس‌وضعیت‌موجودی
              </h5>
              {/* ---- */}
              <ul className="py-4 ">
                <li className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="exist"
                    className="p-2 w-5 h-5 rounded-xl accent-secondary "
                  />
                  <span>موجود</span>
                </li>
                <li className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="non-exist"
                    className="p-2 w-5 h-5 rounded-xl accent-secondary "
                  />
                  <span>نا‌موجود</span>
                </li>
              </ul>
              {/* ---- */}
              <div className="py-4 border-t border-secondary/10">
                <h5 className="w-fit text-color_text text-lg font-bold py-1 border-b-2 border-primary border-dashed">
                  فیلتربراساس‌قیمت
                </h5>
              </div>
              <PriceRangeSlider />
            </div>
          </div>
          {/* -------Products------ */}
          <div className="col-span-12 md:col-span-6 lg:col-span-9 p-5 ">
            {/* ---------Top------ */}
            <div className="w-full flex justify-between">
              <p className="text-secondary">نمایش 1–16 از 28 نتیجه</p>
              <select className="border border-secondary/30 p-1 rounded-lg text-sm" name="" id="">
                <option value="-1">مرتب‌سازی پیشفرض</option>
                <option value="0">مرتب‌سازی بر اساس محبوبیت</option>
                <option value="1">مرتب‌سازی بر اساس امتیاز</option>
                <option value="2">مرتب‌سازی بر اساس جدید‌ترین</option>
                <option value="3">مرتب‌سازی بر اساس ارزانترین</option>
                <option value="4">مرتب‌سازی بر اساس گرانترین</option>
              </select>
            </div>
            <ProductsShop/>
          </div>
        </div>
        {/* -------Pagination-------- */}
        <Pagination/>
      </div>
    </>
  );
}

export default Shop;
