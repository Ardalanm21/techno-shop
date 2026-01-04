import AdminPanelLayout from "@/src/components/layouts/AdminPanelLayout";
import DataTable from "@/src/components/templates/my-admin/users/DataTable";
import Title from "@/src/components/templates/my-admin/Title";
import UserModel from "@/src/models/User";
import React from "react";

async function page() {
  const users = await UserModel.find({});

  return (
    <AdminPanelLayout>
      {users.length === 0 ? (
        <h2 className="text-3xl text-neutral-600 block text-center">
          هیچ کاربری یافت نشد.
        </h2>
      ) : (
        <>
          <Title title={"کاربران"} />
          <DataTable users={JSON.parse(JSON.stringify(users))} />
        </>
      )}
    </AdminPanelLayout>
  );
}

export default page;
