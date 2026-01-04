"use client";

import React, { useState } from "react";
import { useLazyQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { showSwal, validateEmail, validatePassword } from "@/src/utils/helpers";
import { useRouter } from "next/navigation";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter()

  const signIn = async () => {
    const isValidateEmail = validateEmail(email);
    if (!isValidateEmail) {
      return showSwal("ایمیل وارد شده صحیح نیست", "error", "ok");
    }
    if (!password.trim()) {
      return showSwal("لطفا پسورد خود را وارد کنید", "error", "ok");
    }
    const isValidatePassword = validatePassword(password);
    if (!isValidatePassword) {
      return showSwal(
        "رمزعبور وارد شده به اندازه کافی قوی نیست",
        "error",
        "ok"
      );
    }

    const user = { email, password };

    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    if (res.status === 200) {
      setPassword("");
      setEmail("");
      router.replace("/my-account")
      return showSwal("با موفقیت لاگین شدین", "success", "ok");
    } else if (res.status === 401 || res.status === 422) {
      return showSwal("کاربری با این اطلاعات یافت نشد", "error", "تلاش مجدد");
    } else if (res.status === 419) {
      return showSwal("ایمیل یا پسورد صحیح نیست", "error", "تلاش مجدد");
    }
    await res.json();
  };

  return (
    <>
      <label htmlFor="name_number" className="mb-1 text-color_text mt-3">
        اطلاعات‌ حساب‌کاربری‌ خود‌ را‌ وارد‌ کنید
      </label>

      <input
        type="email"
        name="email"
        id="email"
        placeholder="ایمیل"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-6"
        dir="ltr"
        value={email}
        onChange={(e) => {
          setEmail(e.currentTarget.value);
        }}
      />
      <input
        type="password"
        name="password"
        id="password"
        value={password}
        onChange={(e) => {
          setPassword(e.currentTarget.value);
        }}
        placeholder="رمز عبور"
        className="w-full outline-none border border-secondary/30 p-3 rounded-lg mt-2"
        dir="ltr"
      />
      <button
        className="w-full rounded-lg text-primary border border-primary bg-primary_hover font-bold px-4 py-2 my-4"
        onClick={signIn}
      >
        ورود
      </button>
    </>
  );
}

export default Login;
