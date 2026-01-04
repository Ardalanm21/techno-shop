import connectToDB from "@/configs/db";
import BanModel from "@/models/Ban";
import { validateEmail, validatePhone } from "@/utils/helpers";

export async function POST(req) {
  try {
    await connectToDB();
    const { email, phone } = await req.json();

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      return Response.json(
        { message: "email or phone is not valid" },
        { status: 422 }
      );
    }
    const isValidPhone = validatePhone(phone);
    if (!isValidPhone) {
      return Response.json(
        { message: "email or phone is not valid" },
        { status: 422 }
      );
    }
    await BanModel.create({ email, phone });
    return Response.json({ message: "User BanSuccesfully" });
  } catch (err) {
    return Response.json({ message: "Error unknown" }, {status:500});
  }
}
