import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { User } from "next-auth";
import { connectToDatabase } from "@/lib/db";
import UserModel from "@/model/User";
import { NextRequest } from "next/server";
interface RouteParams{
  params: Promise<{
    messageid: string;
  }>;
}
export async function DELETE(request: NextRequest,{ params }: RouteParams) {
  const messageid =(await params).messageid
  await connectToDatabase();
  const session = await getServerSession(authOptions);
  const user: User = session?.user as User;
  // console.log(user as User)
  if (!session || !session.user) {
    return Response.json(
      {
        success: false,
        message: "Not Authenticated",
      },
      { status: 401 },
    );
  }
  try {
    const upatedResult = await UserModel.updateOne(
      { _id: user._id }, //first checking user
      { $pull: { messages: { _id: messageid } } }, // compare mongodb document id  with mesageid
    );
    if (upatedResult.modifiedCount == 0) {
      return Response.json(
        {
          success: false,
          message: "Message not found or already deleted",
        },
        { status: 404 },
      );
    }
    return Response.json(
      {
        success: true,
        message: "Message deleted",
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error in deleting message route", error);
    return Response.json(
      {
        success: false,
        message: "Error deleting message",
      },
      { status: 500 },
    );
  }
}
