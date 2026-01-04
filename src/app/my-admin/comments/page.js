import React from "react";
import AdminPanelLayout from "@/src/components/layouts/AdminPanelLayout";
import DataTable from "@/src/components/templates/my-admin/comments/DataTable";
import Title from "@/src/components/templates/my-admin/Title";
import CommentModel from "@/src/models/Comment";

async function page() {
  const comments = await CommentModel.find({})

  return (
    <AdminPanelLayout>
      {!comments ? (
        <h2 className="text-3xl text-neutral-600 block text-center">
          هیچ کامنتی یافت نشد.
        </h2>
      ) : (
        <>
          <Title title={"کامنت‌ها"} />
          <DataTable comments={JSON.parse(JSON.stringify(comments))} />
        </>
      )}
    </AdminPanelLayout>
  );
}

export default page;
