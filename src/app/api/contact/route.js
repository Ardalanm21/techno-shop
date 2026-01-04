import connectToDB from "@/src/configs/db";
import ContactModel from "@/src/models/Contact";
import { validateEmail, validatePhone } from "@/src/utils/helpers";

export async function POST(req) {
  try {
    connectToDB();
    const body = await req.json();
    const { email, name, subject,  message } = body;

    if (!email.trim() || !name.trim() || !subject.trim() || !message.trim()) {
      return Response.json({ message: "data is not valid" }, { status: 422 });
    }
    const isValidEmail = validateEmail(email);

    if (!isValidEmail) {
      return Response.json(
        { message: "email or name is not valid" },
        { status: 422 }
      );
    }

     await ContactModel.create({
      email,
      name,
      subject,
      message,
    });

    return Response.json({message:"Message saved"}, {status:201})
  } catch (err) {
    return Response.json({message:"Error server"}, {status:500})
  }
}
