import ProductModel from "@/src/models/Product";
import UserModel from "@/src/models/User";
import { authUser } from "@/src/utils/serverHelper";


const { default: connectToDB } = require("@/src/configs/db");
const { default: WishlistModel } = require("@/src/models/Wishlist");

export async function POST(req) {
  try {
    await connectToDB();
    const body = await req.json();
    const { user, product } = body;
    const wish = await WishlistModel.findOne({ user, product });
    if (!wish) {
      await WishlistModel.create({ user, product });
    }
    const isValidUser = await UserModel.findOne({ _id: user });
    if (!isValidUser) {
      return Response.json({ message: "User not found!" }, { status: 422 });
    }
    const isValidProduct = await ProductModel.findOne({ _id: product });
    if (!isValidProduct) {
      return Response.json({ message: "Product not found!" }, { status: 422 });
    }
    return Response.json(
      { message: "Product added to wishlist successfully" },
      { status: 201 }
    );
  } catch (err) {
    return Response.json({ message: err }, { status: 500 });
  }
}

  export async function GET() {
    try{
      await connectToDB()
      const user = await authUser()
      if (!user) {
        return Response.json({message:"user not found"})
      }
      const wishes = await WishlistModel.find({user:user._id}).populate("product").lean()

      if (!wishes) {
        return Response.json({message:"Nothing wish"})
      }
      return Response.json({wishes})
    }catch(err){
          return Response.json({ message: "error ", err }, { status: 500 });
    }
  }
