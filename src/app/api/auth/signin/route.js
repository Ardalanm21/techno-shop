import connectToDB from "@/src/configs/db";
import UserModel from "@/src/models/User";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyPassword,
} from "@/src/utils/auth";
import { validateEmail, validatePassword } from "@/src/utils/helpers";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    connectToDB();
    const body = await req.json();
    const { email, password } = body;

    const isValidEmail = validateEmail(email);
    const isValidPassword = validatePassword(password);
    if (!isValidEmail || !isValidPassword) {
      return Response.json(
        { message: "Invalid email or password" },
        { status: 419 }
      );
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return Response.json({ message: "user not found" }, { status: 422 });
    }

    const isCorrectPassword = await verifyPassword(password, user.password);
    if (!isCorrectPassword) {
      return Response.json(
        { message: "Invalid email or password" },
        { status: 422 }
      );
    }

    const accessToken = generateAccessToken({ email });
    const refreshToken = generateRefreshToken({ email });

    const cookieStore = await cookies();

    return Response.json(
      { message: "User LoggedIn" },
      {
        status: 200,
        headers: cookieStore.set({
          name: "token",
          value: accessToken,
          httpOnly: true,
          path: "/",
          maxAge: 60 * 60 * 24 * 60,
        }),
      }
    );
  } catch (err) {
    console.log("Error => ",err);
    
    return Response.json({ message: "Error Unknown" }, { status: 500 }, err);
  }
}
