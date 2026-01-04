import connectToDB from "@/src/configs/db";
import { verifyAccessToken } from "@/src/utils/auth";
import { cookies } from "next/headers";
import UserModel from "@/src/models/User"

export async function GET() {
    await connectToDB()
    const cookieStore = await cookies()
    const token = ( cookieStore).get('token')?.value
    let user = null;
    if (token) {
      const tokenPayload = verifyAccessToken(token);
      if (tokenPayload) {
        user = await UserModel.findOne({ email: tokenPayload.email }, "-refreshToken -__v -password");
      }
      return Response.json(user)
    }else{
        return Response.json({
            data:null,
            message:"Not access"
        },{status:401})
    }
}