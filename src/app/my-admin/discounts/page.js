import AdminPanelLayout from "@/src/components/layouts/AdminPanelLayout";
import AddDiscount from "@/src/components/templates/my-admin/discounts/AddDiscount";
import DataTable from "@/src/components/templates/my-admin/discounts/DataTable";
import Title from "@/src/components/templates/my-admin/Title";
import DiscountModel from "@/src/models/Discount";
import { PlusCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React from "react";

async function page() {
  const discounts = await DiscountModel.find({});
  return (
    <AdminPanelLayout>
        <AddDiscount/>
      {discounts.length ? (
        <>
          <Title title={"تخفیفات"} />
          <DataTable discounts={JSON.parse(JSON.stringify(discounts))} />
        </>
      ) : (
        <div className="bg-link_hover p-4 text-center mt-10">
            <p>هنوز هیچ کد تخفیفی ثبت نشده است</p>
          </div>
      )}
     
    </AdminPanelLayout>
  );
}

export default page;
