import React from "react";
import Breadcrumbs from "../modules/BreadCrumb";
import ProfileNav from "../templates/my-admin/ProfileNav";

function Layout({ children, username }) {
  
  return (
    <main>
      <div className="container my-5">
        <Breadcrumbs
          items={[{ label: "جیاواز", href: "/" }, { label: "حساب‌کاربری‌من" }]}
          textClass="text-neutral-gray-5"
          secondTextClass=""
          separator=">"
        />
        <div className="p-4 mt-8 bg-white rounded-2xl flex flex-col items-center shadow-[0_0_30px_rgba(0,0,0,0.05)]">
          <ProfileNav username={username}/>
          <div className="p-10 w-full mt-10">{children}</div>
        </div>
      </div>
    </main>
  );
}

export default Layout;
