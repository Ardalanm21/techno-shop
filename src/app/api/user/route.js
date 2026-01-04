import connectToDB from "@/src/configs/db";
import UserModel from "@/src/models/User";
import {
  authUser,
  validateEmail,
  validatePassword,
  validatePhone,
} from "@/src/utils/serverHelper";
import { isValidObjectId } from "mongoose";

export async function POST(req) {
  try {
    connectToDB();
    const body = await req.json();
    const { name, email, password } = body;
    const user = await authUser();

    if (!name.trim() || name.length < 3) {
      return Response.json(
        { message: "Name is not valid! Only letters, 2-50 chars." },
        { status: 422 }
      );
    }

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      return Response.json({ message: "Email is not Valid!" }, { status: 422 });
    }

    if (password?.trim()) {
      const isValidPassword = validatePassword(password);
      if (!isValidPassword) {
        return Response.json(
          { message: "password or email is not Valid!" },
          { status: 422 }
        );
      }
    }

    await UserModel.findByIdAndUpdate(
      { _id: user._id },
      {
        $set: {
          name,
          email,
          password,
        },
      }
    );

    return Response.json({ message: "User Updated" }, { status: 200 });
  } catch (err) {
    return Response.json({ message: err }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await connectToDB();
    const { id } = await req.json();
    if (!isValidObjectId(id)) {
      return Response.json({ message: "id is not valid" }, { status: 422 });
    }
    await UserModel.findOneAndDelete({ _id: id });
    return Response.json({ message: "User removed succesfully" });
  } catch (err) {
    return Response.json({ message: "Error Unknown!!", err }, { status: 500 });
  }
}

// export async function PUT(req) {

// }
