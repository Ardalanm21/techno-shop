import UserPanelLayout from "@/src/components/layouts/UserPanelLayout";
import Tickets from "@/src/components/templates/my-account/tickets/Tickets";
import Title from "@/src/components/templates/my-account/Title";
import TicketModel from "@/src/models/Ticket";
import { authUser } from "@/src/utils/serverHelper";

import { PaperAirplaneIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React from "react";

async function page() {
  const user = await authUser();
  const tickets = await TicketModel.find({ user: user._id })
    .populate("department", "title")
    .populate("user")
    .sort({ _id: -1 });

  return (
    <UserPanelLayout>
      <Title title={"تیکت‌ها"} />
      {/* <h1 className="flex justify-between items-center relative ">
          <Link
            className="text-lg text-nowrap border border-primary rounded-3xl py-2 px-4"
            href={"/my-account/tickets/sendTickets"}
          >
            ارسال تیکت جدید
          </Link>
          <span className="h-[1px] w-full bg-primary"></span>
        </h1> */}
      {tickets.length ? (
        <Tickets tickets={JSON.parse(JSON.stringify(tickets))} />
      ) : (
        <>
          <div className="bg-link_hover p-4 text-center mt-10">
            <p>هنوز هیچ تیکتی ثبت نشده است</p>
          </div>
        </>
      )}
      <div className="w-full flex justify-end mt-6">
        <Link
          href={"/my-account/tickets/sendTickets"}
          className="bg-primary p-1 w-fit text-white rounded-md flex items-center gap-1"
        >
          ارسال تیکت <PaperAirplaneIcon className="size-5 text-white" />
        </Link>
      </div>
    </UserPanelLayout>
  );
}

export default page;
