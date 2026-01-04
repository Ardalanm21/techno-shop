import connectToDB from "@/configs/db";
import UserModel from "@/models/User";

export async function PUT(req) {
  try {
    await connectToDB();
    const body = await req.json();
    const { id } = body;

    const user = await UserModel.findOne({ _id: id });
    if (!user) {
      return Response.json({ message: "User not found!!" }, { status: 422 });
    }
    await UserModel.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          role: user.role === "USER" ? "ADMIN" : "USER",
        },
      }
    );
    return Response.json({ message: "User role Updated" });
  } catch (err) {
    return Response.json({ message: "Error unknown" }, { status: 500 });
  }
}
