"use client"
import React, { useState } from "react";
import Select from "react-select";
import stateData from "@/src/utils/stateData";
const stateOptions = stateData();

const OrderForm = () => {
  const classNames = {
    control: (state) =>
      `!bg-primary_bg !w-full !border !border-neutral-gray-5 p-1 !focus-visible:border-primary !hover:border-neutral-gray-8 !outline-none !rounded-lg  !mt-1`,
    option: (state) => `text-sm`,
  };
  const [stateSelectedOption, setStateSelectedOption] = useState("تهران");
  return (
    <form action="#">
      <div className="w-full">
        <label htmlFor="username" className="text-secondary">
          نام<small className="text-state-error-light">*</small>
        </label>
        <input
          // value={email}
          // onChange={(e) => setEmail(e.target.value)}
          type="text"
          name="username"
          id="username"
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="username" className="text-secondary">
          نام خانوادگی<small className="text-state-error-light">*</small>
        </label>
        <input
          // value={email}
          // onChange={(e) => setEmail(e.target.value)}
          type="text"
          name="username"
          id="username"
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="username" className="text-secondary">
          نام شرکت (اختیاری)
        </label>
        <input
          // value={email}
          // onChange={(e) => setEmail(e.target.value)}
          type="text"
          name="username"
          id="username"
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="username" className="text-secondary">
          استان<small className="text-state-error-light">*</small>
        </label>
        <Select
          defaultValue={stateSelectedOption}
          onChange={setStateSelectedOption}
          isClearable={true}
          isRtl={true}
          isSearchable={true}
          options={stateOptions}
          classNames={classNames}
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="#">
          شهر<small className="text-state-error-light">*</small>
        </label>
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="#">
          آدرس‌خیابان<small className="text-state-error-light">*</small>
        </label>
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
          placeholder="نام‌خیابان و پلاک‌خانه"
        />
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
          placeholder="آپارتمان,مجتمع,واحد و...(اختیاری)"
        />
      </div>

      <div className="w-full mt-6">
        <label htmlFor="#">
          کدپستی (بدون فاصله و با اعداد انگلیسی)
          <small className="text-state-error-light">*</small>
        </label>
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
        />
      </div>
      <div className="w-full mt-6">
        <label htmlFor="#">
          تلفن<small className="text-state-error-light">*</small>
        </label>
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
        />
      </div>
      <div className="w-full mt-6">
        <label htmlFor="#">
          آدرس ایمیل<small className="text-state-error-light">*</small>
        </label>
        <input
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
        />
      </div>

      <div className="w-full mt-12">
        <h3 className="text-2xl mt-4 mb-8">توضیحات‌تکمیلی</h3>

        <label htmlFor="#">توضیحات سفارش (اختیاری)</label>
        <textarea
          className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
          type="text"
          rows={4}
          placeholder="یادداشت‌ها درباره سفارش شما,برای مثال نکات مهم درباره نحوه تحویل سفارش."
        ></textarea>
      </div>
    </form>
  );
}

export default OrderForm;
