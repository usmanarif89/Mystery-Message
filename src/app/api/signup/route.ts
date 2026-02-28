import { connectToDatabase } from "@/lib/db";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "../../../helpers/sendVerificationEmail";

export async function POST(request:Request) {
    await connectToDatabase()

    try {
        // console.log(request)
        const {username,email,password}= await request.json()

        const existingVarifiedUserbyUsername=await UserModel.findOne({
            username,
            isVarified:true
        })

        if(existingVarifiedUserbyUsername){
            return Response.json({
                success:false,
                message:"username is already taken"
            },{status:400})
        }

       
        const existingUserbyEmail= await UserModel.findOne({email})
        const verifyCode=Math.floor(10000+Math.random()*900000).toString()
        if(existingUserbyEmail){
            if(existingUserbyEmail.isVarified){
                 return Response.json({
               success:false,
               message:"user already exist with this email"
           },{status:400})
            }else{
                const hashedPassword= await bcrypt.hash(password,10)
                existingUserbyEmail.password=hashedPassword;
                existingUserbyEmail.verifyCode=verifyCode;
                existingUserbyEmail.verifyCodeExpiry=new Date(Date.now()+3600000)  //1 hour
                await existingUserbyEmail.save()
            }
        }else{
            const hashedPassword= await bcrypt.hash(password,10)
            const expiryDate=new Date()
            expiryDate.setHours(expiryDate.getHours()+1)

            const newUser= new UserModel({
                    username,
                    email,
                    password:hashedPassword,
                    verifyCode,
                    verifyCodeExpiry:expiryDate,
                    isVarified:false,
                    isAcceptingMessage:true,
                    messages:[]
            })
            await newUser.save()
        }
    //  sending verification email
    const emailResponse= await sendVerificationEmail(
        email,
        username,
        verifyCode
    )
    // after checking/console emailResponse, it gives success value
    if(!emailResponse.success){           
           return Response.json({
               success:false,
               message:emailResponse.message
           },{status:500})
    }

     return Response.json({
               success:true,
               message:"User registered successfully.please verify your email"
           },{status:201})


    } catch (error) {
        console.error("error registering user",error)
        return Response.json({
            success:false,
            message:"Error registering user"
        },
        {
            status:500
        }
    )
    }
}