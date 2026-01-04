"use client";
import { showSwal, validateEmail, validatePhone } from "@/src/utils/helpers";
import React, { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const submitMessage = async (e) => {
    e.preventDefault();
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      showSwal(
        "ایمیل معتبر نیست لطفا ایمیل معتبری را وارد کنید",
        "error",
        "ok"
      );
      return;
    }

    if (!name || name.length < 3) {
      showSwal("نام حداقل باید 3 کاراکتر باشد", "error", "ok");
      return false;
    }
    if (!subject || subject.length < 3) {
      showSwal("موضوع حداقل باید 3 کاراکتر باشد", "error", "ok");
      return false;
    }
    if (message.length) {
      if (!message || message.trim().length < 8) {
        showSwal(
          "پیغام شما حداقل باید شامل 8 کاراکتر یا حروف باشد",
          "error",
          "ok"
        );
        return false;
      }
    }
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });
    if (res.status === 201) {
      showSwal("پیغام شما ثبت شد", "success", "ok");
      setEmail("");
      setName("");
      setMessage("");
      setSubject("");
    }
  };

  return (
    <div className="rounded-2xl p-6 bg-white shadow-[0_0_30px_rgba(0,0,0,0.05)] mt-8">
      <span className="text-color_text text-2xl  pb-3 border-b border-secondary">
        فرم تماس باما
      </span>
      <form action="#" className="p-2 lg:p-5 bg-white w-full">
        <div className="mt-8 ">
          <div className="w-full flex flex-col gap-4">
            <p className="w-full">
              <label htmlFor="username" className="text-secondary">
                نام‌شما
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                name="username"
                id="username"
                className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
              />
            </p>
            <p className="w-full">
              <label htmlFor="username" className="text-secondary">
                ایمیل‌شما
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                name="username"
                id="username"
                className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
              />
            </p>
            <p className="w-full">
              <label htmlFor="username" className="text-secondary">
                موضوع
              </label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                type="text"
                name="username"
                id="username"
                className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
              />
            </p>
          </div>
        </div>
        <div className="mt-8">
          <label htmlFor="" className="text-secondary">
            پیغام‌شما(اختیاری)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
            username="comment"
            id="comment"
            rows={8}
            cols={45}
          ></textarea>
        </div>

        <p className="w-full">
          <input
            className="bg-primary mr-0 hover:mr-1 transition-all duration-200 cursor-pointer py-2 px-5 rounded-sm text-white mt-4 w-full"
            name="submit"
            type="button"
            value={"ثبت"}
            onClick={submitMessage}
          />
        </p>
      </form>
    </div>
  );
}

export default Form;
