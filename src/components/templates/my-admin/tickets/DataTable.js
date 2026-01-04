"use client"
import { showSwal } from "@/src/utils/helpers";
import React from "react";
import Swal from "sweetalert2";

function DataTable({ tickets }) {

  console.log(tickets);
  
  const showTicketBody = (body) => {
    showSwal(body,undefined,"فهمیدم")
  }

    const answerTicket = (ticket) => {
    Swal.fire({
      title: "پاسخ مد‌نظر را وارد کنید",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
      },
      showCancelButton: true,
      confirmButtonText: "ثبت",
      showLoaderOnConfirm: true,
      preConfirm: async (bodyAnswer) => {
        try {
          if (bodyAnswer) {
            const answer = {
              ...ticket,
              body: bodyAnswer,
              ticketID: ticket._id,
            };
            const response = await fetch("/api/tickets/answer", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(answer),
            });
            if (response.ok) {
              return Swal.fire({
                title:"پاسخ ثبت شد",
                timer:2000
              });
            }
          }
        } catch (error) {
          Swal.showValidationMessage(`
        Request failed: ${error}
      `);
        }
      },
    });
  };
  return (
    <table className="w-full border border-neutral-gray-2 rounded mb-6 mt-8 border-separate">
      <thead>
        <tr>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            شناسه
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            کاربر
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            عنوان
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            دپارتمان
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            مشاهده
          </th>
          <th className="product-remove px-3 border-collapse bg-neutral-gray-2 py-2.5 text-black border-t border-neutral-gray-4 text-xs font-bold">
            پاسخگویی
          </th>
          
          
        </tr>
      </thead>
      {/* ----Content---- */}
      {tickets.map((ticket, index) => (
        <tbody>
          <tr>
            <td className={`px-3 py-2.5 text-right`}>{index + 1}</td>
            <td className="px-3 py-2.5 text-right">{ticket.user.name}</td>
            <td className="px-3 py-2.5 text-right">{ticket.title}</td>
            <td className="px-3 py-2.5 text-right">{ticket.department.title}</td>
            <td className="px-3 py-2.5 text-center">
              <button onClick={() => showTicketBody(ticket.body)} className="px-3 py-2 bg-primary text-white rounded-md shadow-md shadow-black/10">
                مشاهده
              </button>
            </td>
            <td className="px-3 py-2.5 text-center">

              <button onClick={() => answerTicket(ticket)} className="px-3 py-2 bg-blue-500 text-white rounded-md shadow-md shadow-black/10">
                پاسخ
              </button>
            </td>
           
            
          </tr>
        </tbody>
      ))}
    </table>
  );
}

export default DataTable;
