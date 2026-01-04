import connectToDB from "@/src/configs/db";
import TicketModel from "@/src/models/Ticket";
import Link from "next/link";
import React from "react";

async function Ticket({ _id, body, user, title, department, createdAt, hasAnswer }) {
  await connectToDB()
  const ticketAnswer = await TicketModel.findOne({mainTicket:_id})
console.log(ticketAnswer);

  
  return (
    <Link
      href={`/my-account/tickets/answer/${_id}`}
      className="w-full border-r-4 border-primary p-4 bg-primary_hover flex justify-between rounded-md my-4 mx-auto h-28 items-center"
    >
      <div className=" flex flex-col gap-2.5 items-start">
        <p>عنوان: <span className="text-secondary">{title}</span></p>
        <div className="flex items-center gap-1">
          به:
          <p className="p-2 w-max rounded-md bg-primary text-white text-xs">
            {department.title}
          </p>
        </div>
      </div>
      <div className="text-center flex flex-col gap-2.5 items-center">
        <p>{new Date(createdAt).toLocaleDateString("fa-IR")}</p>
        <p
          className={`rounded-md p-2 ${
            !ticketAnswer
              ? "bg-white text-state-error-light"
              : "bg-state-success text-white"
          }`}
        >
          {ticketAnswer ? "پاسخ داده شده" : "پاسخ داده نشده"}
        </p>
        {/* answer */}
      </div>
    </Link>
  );
}

export default Ticket;
