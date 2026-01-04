import Content from "@/src/components/templates/cart/Content";
import Stepper from "@/src/components/modules/Stepper";;
import React from "react";

function page() {

  return (
    <main>
      <div className="container mt-6 lg:mt-12">
        <Stepper />
        {/* ------Box-Content----- */}
        <Content/>
      </div>
    </main>
  );
}

export default page;
