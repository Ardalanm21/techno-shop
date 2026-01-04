import Layout from "@/src/components/layouts/UserPanelLayout";
import SendTicket from "@/src/components/templates/my-account/tickets/SendTicket";
import React from "react";

function page() {
  return (
    <Layout>
      <SendTicket />
    </Layout>
  );
}

export default page;
