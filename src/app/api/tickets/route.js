import connectToDB from "@/src/configs/db";
import TicketModel from "@/src/models/Ticket";
import { authUser } from "@/src/utils/serverHelper";


export async function POST(req) {
  try {
    connectToDB();
    const user = await authUser();
    const reqBody = await req.json();
    const { title, body, department, subDepartment, priority } = reqBody;

    //  title
  if (!title || typeof title !== "string" || title.trim().length < 3) {
    console.log("title");
   return Response.json({message:"عنوان تیکت معتبر نیست (حداقل ۳ کاراکتر)"}, {status:422});
  }

  //  body
  if (!body || body.trim().length < 5) {
    console.log("body");
   return Response.json({message:"متن تیکت معتبر نیست (حداقل ۵ کاراکتر)."}, {status:422});
  }

  //  department
  if (!department || typeof department !== "string" || department.trim().length === 0) {
    console.log("depart");
   return Response.json({message:"دپارتمان تیکت الزامی است."}, {status:422});
  }

  //  subDepartment
  if (!subDepartment || typeof subDepartment !== "string" || subDepartment.trim().length === 0) {
    console.log("sub");
   return Response.json({message:"زیر-دپارتمان تیکت الزامی است."}, {status:422});
  }

  //  priority

  if (!priority ) {
     console.log("priority");
   return Response.json({message:"اولویت نامعتبر است. باید یکی از:"}, {status:422});
  }

  //  user 
  if (!user) {
    console.log("user");
   return Response.json({message:"کاربر یافت نشد"}, {status:422});
  }


    await TicketModel.create({
      title,
      body,
      department,
      subDepartment,
      priority,
      user: user._id,
    });

    return Response.json(
      { message: "Ticket saved successfully :))" },
      { status: 201 }
    );
  } catch (err) {
    console.log(err);
    
    return Response.json({ message: err }, { status: 500 });
  }
}
