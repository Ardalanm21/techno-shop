"use client";

import { Bars3Icon } from "@heroicons/react/20/solid";
import {
  ChatBubbleBottomCenterIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import React, { useState } from "react";
import Descriptions from "./Descriptions";
import MoreInfos from "./MoreInfos";
import Comments from "./Comments";
import { toPersianDigits } from "@/src/utils/helpers";

export default function Tabs({ product }) {
  if (!product) return null;

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { title: "توضیحات", icon: <ExclamationCircleIcon className="w-5 h-5" />, content: "description" },
    { title: "توضیحات تکمیلی", icon: <Bars3Icon className="w-5 h-5" />, content: "moreInfos" },
    { title: `نظرات (${product.comments?.length > 0 ? (product.comments.filter(comment => comment.isAccept).length ) : 0})`, icon: <ChatBubbleBottomCenterIcon className="w-5 h-5" />, content: "comments" },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex gap-2 border-b w-full justify-between bg-white py-2 rounded-xl shadow-lg shadow-black/10 border border-secondary/2">
        {tabs.map((tabItem, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveTab(tabItem.content);
              setActiveIndex(i);
            }}
            className={`px-4 py-2 text-sm text-nowrap lg:text-base font-bold transition-colors flex w-full justify-center items-center gap-1 ${
              activeIndex === i ? "text-primary" : "text-neutral-gray-8"
            }`}
          >
            {tabItem.icon}
            {tabItem.title}
          </button>
        ))}
      </div>

      <div className="mt-4 p-4 bg-transparent w-full flex justify-start">
        {activeTab === "description" && <Descriptions fullDescription={product.fullDescription || ""} />}
        {activeTab === "moreInfos" && <MoreInfos moreInfos={product.details || []} />}
        {activeTab === "comments" && <Comments productId={product._id} comments={JSON.parse(JSON.stringify(product.comments)) || {}} />}
      </div>
    </div>
  );
}
