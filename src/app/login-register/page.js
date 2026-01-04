"use client"
import Login from "@/src/components/templates/Login-Register/Login";
import Register from "@/src/components/templates/Login-Register/Register";
import { authTypes } from "@/src/utils/constants";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function Login_Register() {
 
  
  const [authType, setAuthType] = useState(authTypes.LOGIN);

  const showRegisterForm = () => setAuthType(authTypes.REGISTER);
  const showloginForm = () => setAuthType(authTypes.LOGIN);

  

  return (
    <>
      <div className="container mt-8">
        {/* BreadCrumb */}
        <ul className="w-full p-3 flex gap-2">
          <li>
            <Link href={"/"} className="text-secondary/50">
              جیاواز
            </Link>
          </li>
          <ChevronLeftIcon className="w-6 h-6 text-primary" />
          <li>
            <strong className="text-color_text"> حساب‌کاربری‌من</strong>
          </li>
        </ul>
        {/* Form */}
        <div className="max-w-[500px] w-full my-8 mx-auto bg-white rounded-tr-[50px] rounded-bl-[50px] text-center p-12 border-y-4 border-primary flex flex-col items-center relative before:content-[''] before:w-[580px] before:h-[calc(100%-80px)] before:bg-[linear-gradient(0deg,#E8A20D,#3C3C3C)] before:absolute before:left-[-40px] before:top-0 before:bottom-0 before:m-auto before:rounded-[200px_0] before:-z-10">
          <Link href={"/"}>
            <Image
              src={"/images/logo.webp"}
              width={200}
              height={90}
              alt="Logo Image"
            />
          </Link>
          <div className="flex items-center gap-2 border-b-2 border-secondary/30 border-dashed pb-3 mt-5">
            <button
              onClick={() => setAuthType("login")}
              className={`${authType==="login" ? "text-primary" : "text-neutral-gray-5"}  text-xl  font-bold`} 
            >
              ورود
            </button>
            <span className="text-neutral-gray-5 text-lg">/</span>
            <button
              onClick={() => setAuthType("register")}
              className={`${authType==="register" ? "text-primary" : "text-neutral-gray-5"}   text-xl  font-bold `}
            >
              ثبت‌نام
            </button>
          </div>
          {authType === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </>
  );
}

export default Login_Register;
