"use client";
import { showSwal } from "@/src/utils/helpers";
import React, { useEffect, useState } from "react";
import { IoHeart, IoHeartHalf } from "react-icons/io5";
import { toast } from "react-toastify";

function AddToWishlist({ productId }) {
  const [user, setUser] = useState("");
  const [isInWishlist, setIsInWishlist] = useState(false);
  
  useEffect(() => {
    const authUser = async () => {
      const res = await fetch("/api/auth/me");
      if (res.status === 200) {
        const data = await res.json();
        setUser({ ...data });
      }
    };
    
    authUser();
  }, []);

  const addToWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      showSwal(
        "برای افزودن به علاقه‌مندی‌ها ابتدا لاگین کنید",
        "warning",
        "ok"
      );
    }
    try {
      if (!isInWishlist) {
        const wish = {
          product: productId,
          user: user._id,
        };
        const res = await fetch("/api/wishlist", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(wish),
        });
        const data = await res.json();

        if (res.status === 201) {
          toast.success("به لیست علاقه‌مندی شما اضافه شد");
          setIsInWishlist(true);

        } else {
          toast.error(data.message);
        }
      } 
    } catch (err) {
      console.log("message:", err);
    }
  };
  return (
    <div
      onClick={addToWishlist}
      className="group/icon relative border  bg-link_hover p-2 mx-4 h-12 flex items-center justify-center rounded-md"
    >
      {!isInWishlist ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6 text-primary"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-6 text-primary"
        >
          <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
        </svg>
      )}

      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 group-hover/icon:-translate-y-1 transition-all duration-200 whitespace-nowrap">
        افزودن به علاقه‌مندی‌ها
      </span>
    </div>
  );
}

export default AddToWishlist;
