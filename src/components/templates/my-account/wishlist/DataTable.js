"use client";
import React, { useEffect, useState } from "react";
import WishProduct from "./WishProduct";
import Swal from "sweetalert2";
import { showSwal } from "@/src/utils/helpers";

function DataTable() {
  const [wishes, setWishes] = useState();
  const fetchWish = async () => {
    try {
      const res = await fetch("/api/wishlist");
      if (!res.ok) {
        throw new Error("error");
      }
      const data = await res.json();
      setWishes(data.wishes);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchWish();
    
  }, []);


 

  const removeProduct = (productId) => {
    Swal.fire({
      title: "آیا از حذف محصول اطمینان دارید؟",
      icon: "question",
      confirmButtonText: "آره",
      cancelButtonText: "نه",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`/api/wishlist/${productId}`, {
          method: "DELETE",
        });
        if (res.status === 200) {
          showSwal("محصول با موفقیت از علاقه‌مندی ها حذف شد", "success", "ok");
          fetchWish()
        }
      }
    });
  };
  return (
    <table className="w-full border border-neutral-gray-2 rounded mb-6 mt-8 border-separate">
      <thead>
        <tr>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold"></th>
          <th className="product-thumbnail px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold"></th>
          <th className="px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            نام‌محصول
          </th>
          <th className="px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            قیمت
          </th>
          <th className="px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            وضعیت‌موجودی
          </th>
          <th className="product-thumbnail px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold"></th>
        </tr>
      </thead>
      {/* ----Product---- */}
      {wishes?.length > 0 ? (
        wishes.map((wish) => (
          <WishProduct
            image={wish.product.image}
            name={wish.product.name}
            price={wish.product.price}
            removeProduct={() => removeProduct(wish.product._id)}
          />
        ))
      ) : (
        <span className="text-sm text-neutral-gray-6 p-4">
          هیچ محصولی به لیست دلخواه شما اضافه نشده است.
        </span>
      )}
    </table>
  );
}

export default DataTable;
