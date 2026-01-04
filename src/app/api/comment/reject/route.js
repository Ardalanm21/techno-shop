import connectToDB from "@/src/configs/db";
import CommentModel from "@/src/models/Comment";
import { isValidObjectId } from "mongoose";

export async function PUT(req) {
  try {
    await connectToDB();
    const { id } = await req.json();
    if (!isValidObjectId(id)) {
      return Response.json({ message: "id is not valid" }, { status: 422 });
    }
    const comment = await CommentModel.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          isAccept: false,
        },
      }
    );
    if (!comment) {
      console.log("Comment not  Found");
      return Response.json({ message: "Comment not  Found" }, { status: 422 });
    }
    return Response.json({ message: "Comment accepted" });
  } catch (err) {
    return Response.json({ message: "Error" }, { status: 500 });
  }
}
