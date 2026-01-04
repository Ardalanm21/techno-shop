import Layout from "@/src/components/layouts/AdminPanelLayout";
import InfoBox from "@/src/components/modules/InfoBox";
import { AiOutlineProduct } from "react-icons/ai";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";
import { ClipboardDocumentIcon, TicketIcon, UsersIcon } from "@heroicons/react/24/outline";
import { authUser } from "@/src/utils/serverHelper";

async function page() {
   const user = await authUser()
  if(!user){
    redirect("/login-register")  
  }
  if(user.role !== "ADMIN"){
    redirect("/my-account")
  }
  

  return (
    <Layout username={user.name}>
      {/* --------------------Content----------------- */}
      <div className="p-10">
        <div className="grid grid-cols-12 ">
          {/* Item-One */}
          <InfoBox title={"تیکت‌های دریافتی"} count={0} icon={<TicketIcon className="size-7 text-primary font-bold group-hover:text-white"/>}/>
          <InfoBox title={"محصولات سایت"} count={0} icon={<AiOutlineProduct className="size-7 text-primary font-bold group-hover:text-white"/>}/>
          <InfoBox title={"مجموع سفارشات"} count={0} icon={<ClipboardDocumentIcon className="size-7 text-primary font-bold group-hover:text-white"/>}/>
          <InfoBox title={"کاربران"} count={0} icon={<UsersIcon className="size-7 text-primary font-bold group-hover:text-white"/>}/>
          
        </div>
      </div>
      {/* --- */}
      <div>
        <p>
          سلام<strong className="text-secondary">{user.name}</strong>){" "}
          <strong className="text-secondary">{user.name}</strong> نیستید؟{" "}
          <Link href={"/"} className="text-primary">
            خارج‌شوید
          </Link>
          )
        </p>

        <p className="font-sans">
          از طریق پیشخوان حساب کاربری‌تان، می‌توانید{" "}
          <Link
            className="text-primary"
            href="/my-account/orders"
          >
            سفارش‌های اخیرتان
          </Link>{" "}
          را مشاهده،{" "}
          <Link href="" className="text-primary">
            آدرس‌های حمل و نقل و صورتحساب‌تان
          </Link>{" "}
          را مدیریت و{" "}
          <Link
            className="text-primary"
            href="/my-account/edit-account"
          >
            جزییات حساب کاربری و کلمه عبور خود را ویرایش کنید
          </Link>
          .
        </p>
      </div>
    </Layout>
  );
}

export default page;
