import connectToDB from "@/src/configs/db";
import SubDepartmentModel from "@/src/models/SubDepartment";
import { isValidObjectId } from "mongoose";


export async function GET(req, { params }) {
  try {
    await connectToDB();
    const {id} = params;
    if (!isValidObjectId(id)) {
      return Response.json({ message: "ID is not valid !!" }, { status: 422 });
    }

    const subDepartments = await SubDepartmentModel.find({ department: id });

    return Response.json(subDepartments, { status: 200 });
  } catch (err) {
    return Response.json({ message: err }, { status: 500 });
  }
}
