"use client";

import { showSwal, validateEmail, validatePassword } from "@/src/utils/helpers";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showRule, setShowRule] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setName(data.name);
      setEmail(data.email);
      // setPhone(data.password)
    };
    getUser();
  }, []);

  const updateUser = async (e) => {
    e.preventDefault();
    if (!name.trim() || name.length < 3) {
      showSwal("Name is not valid! Only letters, 2-50 chars.", "error", "ok");
    }

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      showSwal("Email is not Valid!", "error", "ok");
    }

    const isValidPassword = validatePassword(password);
    if (!isValidPassword) {
      setShowRule(true);
    } else {
      setShowRule(false);
    }

    const userNewInfos = {
      name,
      email,
      password,
    };
    const res = await fetch("/api/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userNewInfos),
    });

    if (res.status === 200) {
      Swal.fire({
        title: "اطلاعات مورد نظر با موفقیت آپدیت شد",
        icon: "success",
        confirmButtonText: "فهمیدم",
      }).then(async (result) => {
        await fetch("/api/auth/signout", { method: "POST" });
        location.replace("/login-register");
      });
    } else {
      console.log(await res.json());
    }
  };

  return (
    <form action="#" className="p-5 bg-white w-full">
      <div className="mt-8 ">
        <div className="w-full flex flex-col gap-4">
          <div className="w-full">
            <label htmlFor="username" className="text-secondary">
              نام‌کاربری
            </label>
            <input
              id="username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>

          <div className="w-full">
            <label htmlFor="email" className="text-secondary">
              آدرس‌ایمیل
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>

          <div className="w-full">
            <label htmlFor="password" className="text-secondary">
              گذرواژه
            </label>
            <div className="flex bg-primary_bg border p-1 border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg">
              <input
                id="password"
                value={password}
                onChange={(e) => {
                  let isValidPassword = validatePassword(password);
                  if (!isValidPassword) {
                    setShowRule(true);
                  } else {
                    setShowRule(false);
                  }
                  setPassword(e.target.value);
                }}
                type={showPass ? "text" : "password"}
                className="text-sm w-full outline-none p-2"
              />
              <button
                className=""
                type="button"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? (
                  <EyeIcon className="size-5" />
                ) : (
                  <EyeSlashIcon className="size-5" />
                )}
              </button>
            </div>
            {(showRule === true && (
              <>
                <div className="bg-state-error-light/50 rounded-md text-color_text p-3 py-2 text-center mb-2">
                  بسیار سست - لطفا یک گذرواژه قوی تر وارد کنید.
                </div>
                <small className="text-neutral-500">
                  راهنمایی: رمز باید دستکم ۷ حرف باشد. برای قوی‌تر کردن آن، از
                  حروف کوچک و بزرگ انگلیسی، اعداد و نمادهایی مانند ! " ؟ $ % ^ &
                  ) استفاده کنید.
                </small>
              </>
            )) ||
              (showRule === false && password.trim() && (
                <div className="bg-state-success-light rounded-md text-white p-3 py-2 text-center mb-2">
                  نیرومند
                </div>
              ))}
          </div>
        </div>
      </div>

      <p className="w-full mt-4">
        <button
          className={`mr-0  transition-all duration-200  py-2 px-5 rounded-sm text-white bg-primary hover:mr-1`}
          name="submit"
          onClick={updateUser}
        >
          ذخیره تغییرات
        </button>
      </p>
    </form>
  );
}

export default Form;
