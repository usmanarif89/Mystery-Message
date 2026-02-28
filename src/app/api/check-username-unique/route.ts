import { connectToDatabase } from "@/lib/db";
import { z } from "zod";
import UserModel from "@/model/User";
import { usernameValidation } from "@/Schemas/signupSchema";
// to apply again same validation on username
const UsernameQuerySchema = z.object({ username: usernameValidation });
export async function GET(request: Request) {
  await connectToDatabase();
  try {
    const { searchParams } = new URL(request.url);
    const queryParam = { username: searchParams.get("username") }; // make object not direct variable
    const result = UsernameQuerySchema.safeParse(queryParam);
    console.log(result);
    if (!result.success) {
      const usernameErrors=result.error.format().username?._errors  || []
      return Response.json(
        {
          success: false,
          message: usernameErrors?.length>0?usernameErrors.join(','):'Invalid query parameter',
        },
        { status: 400 },
      );
    }
    const {username}=result.data
    const existingVarifiedUser=await UserModel.findOne({username,isVarified:true});
    if(existingVarifiedUser){
         return Response.json({
            success:false,
            message:"username is already taken"
        },{status:400})
    }
     return Response.json({
            success:true,
            message:"username is unique"
        },{status:200})
  } catch (error) {
    console.log(error);
    return Response.json(
      {
        success: false,
        message: "error in checking username",
      },
      { status: 500}
    );
  }
}
