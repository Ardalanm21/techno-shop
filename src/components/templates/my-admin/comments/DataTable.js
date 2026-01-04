"use client"
import { showSwal } from "@/src/utils/helpers";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function DataTable({ comments }) {
  const router = useRouter();
  const showAcceptModal = async (commentId) => {
    const res = await fetch("/api/comment/accept", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({id:commentId}),
    });
    if (res.status === 200) {
      showSwal("کامنت تایید شد", "success", "فهمیدم");
      router.refresh();
    } else {
      console.log("error");
    }
  };
  const showRejectModal = async (commentId) => {
    const res = await fetch("/api/comment/reject", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({id:commentId}),
    });
    if (res.status === 200) {
      showSwal("کامنت رد شد", "success", "فهمیدم");
      router.refresh();
    } else {
      console.log("error");
    }
  };
  return (
    <table className="w-full border border-neutral-gray-2 rounded mb-6 mt-8 border-separate">
      <thead>
        <tr>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            شناسه
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            کاربر
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            ایمیل
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            امتیاز
          </th>
          {/* <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            محصول
          </th> */}
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            تاریخ ثبت
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            مشاهده
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            ویرایش
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            تایید
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            پاسخ
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            حذف
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            بن
          </th>
        </tr>
      </thead>
      {/* ----Content---- */}
      {comments.map((comment, index) => (
        <tbody>
          <tr>
            <td className="px-3 py-2.5 text-right">{index + 1}</td>
            <td className="px-3 py-2.5 text-right">{comment.username}</td>
            <td className="px-3 py-2.5 text-right">{comment.email}</td>
            <td className="px-3 py-2.5 text-right flex">
              {new Array(comment.score).fill().map(() => (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 w-5 h-5 text-primary"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd"
                  />
                </svg>
              ))}
              {new Array(5 - comment.score).fill().map(() => (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 w-5 h-5 text-primary"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                  />
                </svg>
              ))}
            </td>
            {/* <td className="px-3 py-2.5 text-right">{comment.product}</td> */}
            <td className="px-3 py-2.5 text-right">
              {new Date(comment.date).toLocaleDateString("fa-IR")}
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-primary text-white rounded-md shadow-md shadow-black/10">
                مشاهده
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-blue-500 text-white rounded-md shadow-md shadow-black/10">
                ویرایش
              </button>
            </td>

            <td className="px-3 py-2.5 text-center">
              {comment.isAccept ? (
                <button onClick={() => showRejectModal(comment._id)} className="px-3 py-2 bg-state-error-light/30 text-state-error rounded-md shadow-md shadow-black/10">
                  رد
                </button>
              ) : (
                <button
                  onClick={() => showAcceptModal(comment._id)}
                  className="px-3 py-2 bg-state-success-light/30 text-state-success rounded-md shadow-md shadow-black/10"
                >
                  تایید
                </button>
              )}
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-state-success-light/30 text-state-success rounded-md shadow-md shadow-black/10">
                پاسخ
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-state-error-light/30 text-state-error rounded-md shadow-md shadow-black/10">
                حذف
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-state-error-light/30 text-state-error rounded-md shadow-md shadow-black/10">
                بن
              </button>
            </td>
          </tr>
        </tbody>
      ))}
    </table>
  );
}

export default DataTable;
