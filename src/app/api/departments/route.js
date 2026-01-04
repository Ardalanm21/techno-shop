import connectToDB from "@/src/configs/db";
import DepartmentModel from "@/src/models/Department";


export async function POST(req) {
  try {
      connectToDB();
    const body = await req.json();
    const errors = [];
    const { title } = body;
    if (!title || typeof title !== "string") {
      errors.push("عنوان الزامی است.");
    } else if (title.trim().length < 5 || title.trim().length > 120) {
      errors.push("عنوان باید بین 5 تا 120 کاراکتر باشد.");
    }

    await DepartmentModel.create({ title });
    return Response.json({message:"Department created succesfully!"}, {status:201})
} catch (err) {
    return Response.json({ message: err }, { status: 500 });
  }
}
export async function GET() {
  connectToDB()
  const department = await DepartmentModel.find({})
  return Response.json(department)
}
