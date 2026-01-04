"use client"
import {
  showSwal,
  validateEmail,
  validatePassword,
  validatePhone,
} from "@/src/utils/helpers";
import { redirect } from "next/dist/server/api-utils";
import Link from "next/link";
import { useRouter } from "next/navigation";

import React, { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const router = useRouter()
  const signUp = async () => {
    if (!name.trim()) {
      return showSwal("نام را وارد کنید", "error", "تلاش مجدد");
    }
    if (phone?.trim()) {
      const isValidPhone = validatePhone(phone);
      if (!isValidPhone) {
        return showSwal("شماره موبایل معتبر نمیباشد", "error", "تلاش مجدد");
      }
    }

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      return showSwal("ایمیل معتبر نمیباشد", "error", "تلاش مجدد");
    }

    const isValidPassword = validatePassword(password);
    if (!isValidPassword) {
      return showSwal("پسورد قابل حدس میباشد", "error", "تلاش مجدد");
    }

    const newUser = {
      name,
      phone,
      email,
      password,
    };
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });
    const data = await res.json();
    if (!res.ok) {
      switch (res.status) {
        case 422:
          showSwal(data.message, "error", "تلاش مجدد");
          break;

        case 500:
          showSwal("خطای سرور دوباره تلاش کن", "error", "تلاش مجدد");
          break;
      }
    } else {
      setName("");
      setPhone("");
      setEmail("");
      setPassword("");
      router.replace("/my-account")
      return showSwal(
        "ثبت نام با موفقیت انجام شد!",
        "success",
        "ورود به پنل کاربری"
      );
    }
  };
  return (
    <>
      <label htmlFor="phone_number" className="mb-1 text-color_text mt-3">
        اطلاعات‌ حساب‌کاربری‌ خود‌ را‌ وارد‌ کنید
      </label>

      <input
        type="text"
        name="name"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="نام"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-6"
        dir="ltr"
      />
      <input
        type="text"
        name="phone"
        id="phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="شماره‌تلفن:09 (دلخواه)"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-2"
        dir="ltr"
      />
      <input
        type="email"
        name="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ایمیل"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-2"
        dir="ltr"
      />
      <input
        type="password"
        name="password"
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="رمز‌عبور"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-2"
        dir="ltr"
      />
      <button
        onClick={signUp}
        className="w-full rounded-lg text-primary border border-primary bg-primary_hover font-bold px-4 py-2 my-4"
      >
        ثبت‌نام
      </button>
    </>
  );
}

export default Register;
