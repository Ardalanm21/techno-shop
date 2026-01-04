import connectToDB from "@/src/configs/db";
import WishlistModel from "@/src/models/Wishlist";
import { authUser } from "@/src/utils/serverHelper";



export async function DELETE(req, { params }) {
  try {
    await connectToDB();
    const user = await authUser();
    if (!user) {
      return Response.json({ message: "First Login" }, { status: 401 });
    }
    const {id} = await params;
    await WishlistModel.findOneAndDelete({
      product: id,
      user: user._id,
    }).populate("product");

    return Response.json({message:"Product Removed succesfully"})
  } catch (err) {
    return Response.json({message:err

    })
  }
}
