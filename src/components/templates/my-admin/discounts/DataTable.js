"use client";
import { showSwal } from "@/src/utils/helpers";
import { useRouter } from "next/navigation";
import React from "react";
import Swal from "sweetalert2";

function DataTable({ discounts }) {
  const router = useRouter()
  const removeDiscount = async (discountId) => {
    Swal.fire({
      title: "آیا میخواهید کد‌تخفیف را حذف کنید؟",
      icon: "question",
      confirmButtonText: "آره",
      cancelButtonText: "خیر",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`/api/discounts/${discountId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (res.status === 200) {
          showSwal("کد تخفیف مورد نظر حذف شد", "success", "فهمیدم");
          router.refresh()
        }
      }
    });
  };
  return (
    <table className="w-full border border-neutral-gray-2 rounded mb-6 mt-8 border-separate">
      <thead>
        <tr>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            شناسه
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            کد
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            درصد تخفیف
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            حداکثر استفاده
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            دفعات استفاده شده
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            حذف
          </th>
        </tr>
      </thead>
      {/* ----Content---- */}
      {discounts.map((discount, index) => (
        <tbody>
          <tr>
            <td className={`px-3 py-2.5 text-right`}>{index + 1}</td>
            <td className="px-3 py-2.5 text-right">{discount.code}</td>
            <td className="px-3 py-2.5 text-right">{discount.percent}%</td>
            <td className="px-3 py-2.5 text-right">{discount.maxUse}</td>
            <td className="px-3 py-2.5 text-right">{discount.usedOnes}</td>

            <td className="px-3 py-2.5 text-center">
              <button
                onClick={() => removeDiscount(discount._id)}
                className="px-3 py-2 bg-blue-500 text-white rounded-md shadow-md shadow-black/10"
              >
                حذف
              </button>
            </td>
          </tr>
        </tbody>
      ))}
    </table>
  );
}

export default DataTable;
