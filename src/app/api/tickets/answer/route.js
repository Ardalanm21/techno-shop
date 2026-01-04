import connectToDB from "@/src/configs/db";
import TicketModel from "@/src/models/Ticket";
import { authUser } from "@/src/utils/serverHelper";


export async function POST(req) {
    try{
connectToDB()
    const {title, body ,department, subDepartment, priority, ticketID} = await req.json()
    const user = await authUser()


    await TicketModel.create({
        title,
        body,
        department,
        subDepartment,
        priority,
        user:user._id,
        isAnswer:true,
        hasAnswer:false,
        mainTicket:ticketID
    })

    return Response.json({message:"answer ticket success"}, {status:201})
    }catch(err){
        console.log(err);
        
        return Response.json({message:"Error unknown", err}, {status:500})
    }

    
    
}