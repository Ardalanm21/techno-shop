"use client";
import React, { useState } from "react";
import CommentRating from "./CommentRating";
import { showSwal, validateEmail } from "@/src/utils/helpers";
import CommentModel from "@/src/models/Comment";
import { useRouter } from "next/navigation";

function CommentForm({ productID }) {
  console.log(productID);
  
  const router = useRouter()
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState(0);
  const [body, setBody] = useState("");



  const submitComment = async (e) => {
    e.preventDefault();
    // Validation
    if (!username || username.length < 3) {
      showSwal("نام حداقل باید 3 کاراکتر باشد", "error", "ok");
      return false;
    }
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      showSwal("ایمیل معتبر نمیباشد", "error", "ok");
      return false;
    }

    if (!body || body.trim().length < 5) {
      showSwal(
        "دیدگاه شما حداقل باید شامل 5 کاراکتر یا حروف باشد",
        "error",
        "ok"
      );
      return false;
    }
    const comment = {
      username,
      email,
      score,
      body,
      product:productID
    };
    const res = await fetch("/api/comment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(comment),
    });
  if (res.status === 201) {
    setBody("")
    setUsername("")
    setScore(0)
    setEmail("")
    showSwal("دیدگاه شما ثبت شد", "success", "OK")
    router.refresh()
  }
  };
  return (
    <>
      {/* Comment-Form-----------> */}
      <h2 className="mt-4 mb-6 text-xl text-neutral-gray-9 font-bold ">دیدگاه‌خود‌را‌بنویسید</h2>
      <form action="#" className="p-5 bg-white w-full">
        <p className="text-neutral-gray-7">
          نشانی ایمیل شما منتشر نخواهد شد. بخش‌های موردنیاز علامت‌گذاری شده‌اند
          *
        </p>
        <div className="mt-6">
          <label htmlFor="" className="text-secondary">
            امتیاز‌شما<b className="text-state-error-light">*</b>
          </label>
          <CommentRating initialRating={score} onRate={(r) => setScore(r)} />
        </div>
        <div className="mt-8">
          <label htmlFor="" className="text-secondary">
            دیدگاه‌شما<b className="text-state-error-light">*</b>
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-2"
            username="comment"
            id="comment"
            rows={8}
            cols={45}
          ></textarea>
        </div>
        <div className="mt-8 ">
          <div className="w-full flex gap-2.5">
            <p className="w-[calc(50%-10px)]">
              <label htmlFor="username" className="text-secondary">
                نام<b className="text-state-error-light">*</b>
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                name="username"
                id="username"
                className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-2"
              />
            </p>
            <p className="w-[calc(50%-10px)]">
              <label htmlFor="username" className="text-secondary">
                ایمیل<b className="text-state-error-light">*</b>
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                name="username"
                id="username"
                className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-2"
              />
            </p>
          </div>
        </div>
        <p className="w-full mt-8 flex items-center gap-3 mb-4">
          <input type="checkbox" className="w-5 h-5 rounded-md" name="" id="" />
          <label htmlFor="username" className="text-secondary">
            ذخیره نام، ایمیل و وبسایت من در مرورگر برای زمانی که دوباره دیدگاهی
            می‌نویسم.
          </label>
        </p>

        <p className="w-full">
          <input
            className="bg-primary mr-0 hover:mr-1 transition-all duration-200 cursor-pointer py-2 px-5 rounded-sm text-white"
            name="submit"
            type="button"
            value={"ثبت"}
            onClick={submitComment}
          />
        </p>
      </form>
    </>
  );
}

export default CommentForm;
