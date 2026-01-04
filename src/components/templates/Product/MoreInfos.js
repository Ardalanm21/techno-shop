import { toPersianDigits } from "@/src/utils/helpers";
import React from "react";

function MoreInfos({ moreInfos }) {
  const titleMap = {
    memory: "حافظه (گیگابایت)",
    ram: "رم (گیگابایت)",
    os: "سیستم‌عامل",
    weight: "وزن (گرم)",
    suitableFor: "مناسب برای",
    color: "رنگ",
  };

  const formatInfoValue = (info) => {
    if (info.title === "weight") {
      return info.value >= 1000
        ? `${Number(info.value / 1000).toFixed(1)} (کیلو‌گرم)`
        : `${Number(info.value)} (گرم)`;
    } else {
      return Array.isArray(info.value) ? info.value.join("/") : info.value;
    }
  };
  return (
    <>
      {/* --------Table-deatil */}
      <div className="w-full">
        <div className="flex flex-col bg-transparent rounded-3xl p-8">
          <h2 className="text-color_text text-2xl font-bold mt-6 mb-3">
            توضیحات‌تکمیلی
          </h2>
          <div className="mt-4">
            <table className="w-full">
              <tbody>
                {moreInfos?.map((info, idx) => (
                  <tr
                    key={idx}
                    className={`w-full border-b border-neutral-gray-4 ${
                      idx % 2 === 0 ? "bg-[#f8f4eb]" : ""
                    }`}
                  >
                    <th className="w-[150px] font-bold text-secondary p-4 text-sm">
                      {info.title !== "weight"
                        ? titleMap[info.title]
                        : info.value >= 1000
                        ? "وزن (کیلوگرم)"
                        : "وزن (گرم)"}
                    </th>
                    <td className="">
                      <p className="text-neutral-gray-9 text-sm">
                        {formatInfoValue(info)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default MoreInfos;
