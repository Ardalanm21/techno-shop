import connectToDB from "@/src/configs/db";
import ProductModel from "@/src/models/Product";

export async function POST(req) {
  try {
    connectToDB();
    const body = await req.json();
    const {
      name,
      image,
      price,
      shortDescription,
      fullDescription,
      details,
      score
    } = body;
    const product = await ProductModel.create({
      name,
      image,
      price,
      shortDescription,
      fullDescription,
      details,
      score
    });
    return Response.json(
      { message: "Create Product Succesfully", data: product },
      { status: 201 }
    );
  } catch (err) {
    return Response.json({ message: "Error", err }, { status: 500 });
  }
}

export async function GET() {
  const products = await ProductModel.find({}, "-__v").populate("comments");
  return Response.json(products);
}
