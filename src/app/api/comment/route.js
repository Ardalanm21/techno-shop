import connectToDB from "@/src/configs/db";
import CommentModel from "@/src/models/Comment";
import ProductModel from "@/src/models/Product";
import { validateEmail } from "@/src/utils/helpers";

export async function POST(req) {
  try {
    connectToDB();
    const reqBody = await req.json();
    const { username, body, email, score, product } = reqBody;

    if (
      !username.trim() ||
      !body.trim() ||
      !email.trim() 
      
    ) {
      return Response.json({ message: "Data invalid" }, { status: 422 });
    }

    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      return Response.json({ message: "Email or username invalid" }, { status: 422 });
    }

    const comment = await CommentModel.create({
      username,
      body,
      email,
      score,
      product,
    });

     await ProductModel.findOneAndUpdate(
      {
        _id: product,
      },
      {
        $push: {
          comments: comment._id,
        },
      }
    );
    return Response.json(
      { message: "Comment created successfully!" },
      { status: 201 }
    );
  } catch (err) {
    return Response.json({ message: "Error!", err }, { status: 500 });
  }
}

export async function GET() {
    const comments = await CommentModel.find({}, "-__v")
    return Response.json(
        { message: comments },
        { status: 201 }
      );
}
