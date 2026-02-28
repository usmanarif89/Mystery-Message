import { connectToDatabase } from "@/lib/db";
import UserModel from "@/model/User";

export async function POST(request: Request) {
  await connectToDatabase();
  try {
    const { username, code } = await request.json();
    const decodedUsername = decodeURIComponent(username);
    const user = await UserModel.findOne({ username: decodedUsername });
    if (!user) {
      return Response.json(
        {
          success: false,
          message: "user not found",
        },
        { status: 500 },
      );
    }
    const isCodeValid = user.verifyCode === code;
    console.log(code)
    console.log(user.verifyCode)
    const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();
    if (isCodeValid && isCodeNotExpired) {
      user.isVarified = true;
      await user.save();
      return Response.json(
        {
          success: true,
          message: "Account varified",
        },
        { status: 200 },
      );
    } else if (!isCodeNotExpired) {
      return Response.json(
        {
          success: false,
          message: "Code is expired.Please signup again",
        },
        { status: 500 },
      );
    }else{
    return Response.json(
      {
        success: false,
        message: "Incorrect varification code"
      },
      { status: 500}
    );
    }
  } catch (error) {
    console.log(error);
    return Response.json(
      {
        success: false,
        message: "error in verifying code",
      },
      { status: 500 },
    );
  }
}
