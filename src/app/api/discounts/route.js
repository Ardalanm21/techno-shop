import connectToDB from "@/src/configs/db";
import DiscountModel from "@/src/models/Discount";

export async function POST(req) {
  try {
    await connectToDB();
    const body = await req.json();
    const { code, maxUse, percent, product } = body;

    if (!code || code.trim().length < 3) {
      return Response.json(
        { message: "کد تخفیف معتبر نیست (حداقل ۳ کاراکتر)." },
        { status: 422 }
      );
    }

    //  maxUse
    if (maxUse === undefined || isNaN(maxUse) || maxUse <= 0) {
      return Response.json(
        { message: "تعداد دفعات مجاز باید عددی بزرگ‌تر از صفر باشد." },
        { status: 422 }
      );
    }

    //  percent
    if (
      percent === undefined ||
      isNaN(percent) ||
      percent <= 0 ||
      percent > 100
    ) {
      return Response.json(
        { message: "درصد تخفیف باید عددی بین ۱ تا ۱۰۰ باشد." },
        { status: 422 }
      );
    }

    if (!product) {
      return Response.json(
        { message: "شناسه محصول باید موجود باشد (در صورت وجود)." },
        { status: 422 }
      );
    }

    await DiscountModel.create({
      code,
      maxUse,
      percent,
      product,
    });
    return Response.json({ message: "created Discount" }, { status: 201 });
  } catch (err) {
    return Response.json({ message: "Error unknown", err }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await connectToDB();
    const { code } = await req.json();
    if (!code) {
      return Response.json({ message: "Code is not valid" }, { status: 422 });
    }
    const discount = await DiscountModel.findOne({ code });
    await DiscountModel.findOneAndUpdate(
      { code },
      {
        $inc: {
          usedOnes: 1,
        },
      }
    );
    if (!discount) {
      return Response.json({ message: "Code notfound" }, { status: 404 });
    } else if (discount.usedOnes >= discount.maxUse) {
      return Response.json({ message: "Code usage limit" }, { status: 422 });
    } else {
      return Response.json(discount);
    }
  } catch (err) {
    return Response.json({ message: err }, { status: 500 });
  }
}
