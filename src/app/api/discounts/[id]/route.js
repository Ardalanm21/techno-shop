import connectToDB from "@/src/configs/db";
import DiscountModel from "@/src/models/Discount";
import { isValidObjectId } from "mongoose";

export async function DELETE(req,{ params }) {
  try {
    await connectToDB();
    const discountId =  params.id;
    console.log(discountId);
    
    if (isValidObjectId(discountId)) {
         await DiscountModel.findOneAndDelete({_id:discountId})
        return Response.json({message:"Discount Removed successfully"})
    }
    return Response.json({message:"Id is not valid!!"}, {status:422})
  } catch (err) {
    console.log("err",err);
    
    return Response.json({message:"Errorrr!!", err}, {status:500})
  }
}


