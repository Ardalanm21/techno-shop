"use client";
import { showSwal } from "@/src/utils/helpers";
import { PlusIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

function AddDiscount() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({});
  const [code, setCode] = useState("");
  const [maxUse, setMaxUse] = useState("");
  const [percent, setPercent] = useState("");
  const router = useRouter();

  useEffect(() => {
    const getProduct = async () => {
      const res = await fetch("/api/product");
      const data = await res.json();
      setProducts(data);
    };
    getProduct();
  }, []);

  const createDiscount = async () => {
    const newDiscount = {
      code,
      percent,
      maxUse,
      product,
    };
    const res = await fetch("/api/discounts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newDiscount),
    });
    if (res.status === 201) {
      showSwal("کد تخفیف ایجاد شد", "success", "فهمیدم");
      setCode(" ");
      setMaxUse(" ");
      setPercent(" ");
      router.refresh();
    }
  };
  return (
    <div className="mt-8 ">
      <div className="w-full flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="w-1/2">
            <label htmlFor="department" className="text-secondary">
              شناسه تخفیف
            </label>
            <input
              id="code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>

          <div className="w-1/2">
            <label htmlFor="subDepartments" className="text-secondary">
              درصد تخفیف
            </label>
            <input
              id="percent"
              value={percent}
              onChange={(e) => setPercent(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-1/2">
            <label htmlFor="title" className="text-secondary">
              حداکثر استفاده
            </label>
            <input
              id="maxUse"
              value={maxUse}
              onChange={(e) => setMaxUse(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>

          <div className="w-1/2">
            <label htmlFor="priority" className="text-secondary">
              محصول
            </label>
            <select
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
              onChange={(event) => setProduct(event.target.value)}
            >
              <option value={-1}>لطفا محصول را انتخاب نمایید</option>
              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 w-full">
          <button
            className={`mr-0 text-sm transition-all duration-200  py-2 px-5 rounded-sm text-white bg-primary hover:mr-1 flex items-center`}
            name="submit"
            onClick={createDiscount}
          >
            <PlusIcon className="size-5" /> ثبت کد‌تخفیف
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddDiscount;
