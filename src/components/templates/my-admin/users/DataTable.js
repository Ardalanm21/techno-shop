import React from "react";

function DataTable({ users }) {
  
  return (
    <table className="w-full border border-neutral-gray-2 rounded mb-6 mt-8 border-separate">
      <thead>
        <tr>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            شناسه
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            نام‌کاربری
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            ایمیل
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            نقش
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            ویرایش
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            تغییر‌نقش
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            حذف
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            بن
          </th>
        </tr>
      </thead>
      {/* ----Content---- */}
      {users.map((user, index) => (
        <tbody>
          <tr>
            <td className="px-3 py-2.5 text-right">{index + 1}</td>
            <td className="px-3 py-2.5 text-right">{user.name}</td>
            <td className="px-3 py-2.5 text-right">{user.email}</td>
            <td className="px-3 py-2.5 text-right">{user.role}</td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-primary text-white rounded-md shadow-md shadow-black/10">
                ویرایش
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-blue-500 text-white rounded-md shadow-md shadow-black/10">
                تغییر‌نقش
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-state-error-light/30 text-state-error rounded-md shadow-md shadow-black/10">
                حذف
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">
              <button className="px-3 py-2 bg-state-error-light/30 text-state-error rounded-md shadow-md shadow-black/10">
                بن
              </button>
            </td>
          </tr>
        </tbody>
      ))}
    </table>
  );
}

export default DataTable;
