import Image from "next/image";
import React from "react";

function Answer({ type, ticket }) {

  
  return (
    <>
    <div className={`w-full flex ${type === "admin" && "flex-row-reverse"}`}>
      <div className="mb-5 flex w-1/2">
        {/* ---Avatar--- */}
        <Image className="size-8" width={32} height={32}  src={"/images/icon/none-user.jpg"} />
        <div className={`w-1/2 ${type === "admin" ? "bg-link_hover":"bg-white" }  border border-neutral-gray-2 shadow-md shadow-black/10 mr-8 p-5 pb-0 flex flex-col gap-4 w-full`}>
          <div className="flex items-center  gap-2">
            <h3 className="text-lg"></h3>
            <span className="text-white text-sm bg-primary p-1 px-2 rounded-md">
              {type === "admin" ? "مدیر" : "کاربر"}
            </span>
          </div>
          <p className="text-sm text-secondary-gray-8 mb-4">{ticket.body}</p>
        </div>
      </div>
    </div>
      
    </>
  );
}

export default Answer;
