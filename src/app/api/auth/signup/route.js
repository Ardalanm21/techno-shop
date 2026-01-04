import connectToDB from "@/src/configs/db";
import UserModel from "@/src/models/User";
import { generateAccessToken, hashPassword } from "@/src/utils/auth";
import { roles } from "@/src/utils/constants";
import {
  validateEmail,
  validatePassword,
  validatePhone,
} from "@/src/utils/helpers";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    await connectToDB();
    const body = await req.json();
    const { name, email, password, phone } = body;

    // Validation
    if (!name.trim()) {
      return Response.json(
        { message: "Data is not valid !!" },
        { status: 422 }
      );
    }

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      return Response.json({ message: "ایمیل معتبر نمیباشد" }, { status: 422 });
    }

    if (phone?.trim()) {
      const isValidPhone = validatePhone(phone);
      if (!isValidPhone) {
        return Response.json(
          { message: "شماره‌موبایل معتبر نمیباشد" },
          { status: 422 }
        );
      }
      const isUserExistIsPhone = await UserModel.findOne({
        $or: [{ phone }, { email }],
      });
      if (isUserExistIsPhone) {
        return Response.json(
          { message: "The  email or phone exist already !!" },
          { status: 422 }
        );
      }
    }
    if (!password.trim()) {
      return Response.json(
        { message: "Data is not valid !!" },
        { status: 422 }
      );
    }
    const isUserExist = await UserModel.findOne({
      $or: [{ email }],
    });
    if (isUserExist) {
      return Response.json(
        { message: "The  email or phone exist already !!" },
        { status: 422 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const accessToken = generateAccessToken({ email });

    const users = await UserModel.find({});
    await UserModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: users.length > 0 ? roles.USER : roles.ADMIN,
    });

    const cookieStore = await cookies();

    return Response.json(
      { message: "Create User" },
      {
        status: 201,
        headers: cookieStore.set({
          name: "token",
          value: accessToken,
          httpOnly: true,
          path: "/",
          maxAge: 60,
        }),
      }
    );
  } catch (err) {
    return Response.json({ message: "Oooops! Error Unknown" }, { status: 500 });
  }
}
