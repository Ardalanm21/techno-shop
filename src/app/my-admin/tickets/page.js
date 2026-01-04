import React from "react";
import AdminPanelLayout from "@/src/components/layouts/AdminPanelLayout";
import DataTable from "@/src/components/templates/my-admin/tickets/DataTable";
import Title from "@/src/components/templates/my-admin/Title";
import TicketModel from "@/src/models/Ticket";

async function page() {
  const ticketsNoAnswer = await TicketModel.find({isAnswer:false})
    .populate("user", "name")
    .populate("department");
  
    const ticketsAnswer = await TicketModel.find({isAnswer:true})
    .populate("mainTicket")
    .populate("user", "name")
    .populate("department");

    const tickets = ticketsNoAnswer.map(ticket => ticket._id === ticketsAnswer.map(ticket => ticket.mainTicket))
    console.log(tickets);
    
  return (
    <AdminPanelLayout>
      {!tickets ? (
        <h2 className="text-3xl text-neutral-600 block text-center">
          هیچ تیکتی یافت نشد.
        </h2>
      ) : (
        <>
          <Title title={"تیکت‌ها"} />
          <DataTable tickets={JSON.parse(JSON.stringify(ticketsNoAnswer))} />
        </>
      )}
    </AdminPanelLayout>
  );
}

export default page;
