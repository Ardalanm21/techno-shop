"use client";
import { showSwal } from "@/src/utils/helpers";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import Swal from "sweetalert2";

function WishProduct({ image, name, price,  removeProduct }) {
  
  return (
    <tbody>
      <tr>
        <td className="px-3 py-2.5 text-right">
          <button
            onClick={ removeProduct}
            className="flex items-center justify-center text-state-error-light hover:bg-state-error-light hover:text-white size-6  rounded-full"
          >
            x
          </button>
        </td>
        <td className="px-3 py-2.5 text-right">
          <Image src={image} width={56} height={56} alt="Wish Image" />
        </td>
        <td className="px-3 py-2.5 text-right">
          <Link href={"/"} className=" text-primary text-lg  line-clamp-1">
            {name}
          </Link>
        </td>
        <td className="px-3 py-2.5">
          <span className="text-color_text text-sm font-bold">
            {Number(price).toLocaleString("fa-IR")}
            <span className="font-sans text-sm mr-1">تومان</span>
          </span>
        </td>
        <td className="px-3 py-2.5">
          <span className="text-state-success-light text-sm">موجود</span>
        </td>
        <td className="px-3 py-2.5">
          <button className="text-state-warning-light text-sm">
            افزودن‌به‌سبد‌خرید
          </button>
        </td>
      </tr>
    </tbody>
  );
}

export default WishProduct;
