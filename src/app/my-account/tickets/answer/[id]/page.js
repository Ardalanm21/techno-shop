import Layout from "@/src/components/layouts/UserPanelLayout";
import Answer from "@/src/components/templates/my-account/tickets/Answer";
import TicketModel from "@/src/models/Ticket";
import Link from "next/link";
import React from "react";

async function page({ params }) {
  const {id} = await params;

  const ticket = await TicketModel.findOne({ _id: id }).populate(
    "user",
    "name"
  );


  const isAnswerTicket = await TicketModel.findOne({ mainTicket: ticket._id });
  
  
  return (
    <Layout>
      <div className="container">
        
        <div className="mt-8">
          <Answer type={"user"} ticket={JSON.parse(JSON.stringify(ticket))} />
          {
            isAnswerTicket && <Answer type={"admin"}  ticket={JSON.parse(JSON.stringify(isAnswerTicket))} />
          }
          {!isAnswerTicket && (
            <p className="bg-state-warning-bg p-4 text-center rounded-sm">
              هنوز پاسخی دریافت نکردید
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default page;
