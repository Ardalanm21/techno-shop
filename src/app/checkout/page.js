import React from "react";
import Stepper from "@/src/components/modules/Stepper";
import Content from "@/src/components/templates/checkout/Content";

function page() {
  return (
    <main>
      <div className="container mt-12">
        <Stepper />
        <Content/>
      </div>
    </main>
  );
}

export default page;
