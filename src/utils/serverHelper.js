import { cookies } from "next/headers";
import connectToDB from "../configs/db";
import { verifyAccessToken } from "./auth";
import UserModel from "../models/User";


export const authUser = async () => {
  await connectToDB();

  const cookiesStore = await cookies(); 
  const rawToken = cookiesStore.get("token")?.value;

  if (!rawToken) {
    console.log(" No token found in cookies");
    return null;
  }


  const token = decodeURIComponent(rawToken);

  const tokenPayload = verifyAccessToken(token);
  if (!tokenPayload) {
    console.log(" Invalid token payload");
    return null;
  }

  const user = await UserModel.findOne({ email: tokenPayload.email });
  if (!user) {
    console.log(" No user found in database");
    return null;
  }

  return user;
};

export {authUser}