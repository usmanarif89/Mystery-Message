import { resend } from "@/lib/resend";
import VerificationEmail from "../../email/VerificationEmails";
import { ApiResponse } from "@/types/ApiResponse";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifycode: string
): Promise<ApiResponse> {
  try {
    await resend.emails.send({
  from: 'onboarding@resend.dev',
  to: email,
  subject: 'Mystery Message | verification code',
  react: VerificationEmail({username,otp:verifycode}),
});


    return { success: true, message: "verification email send successfully" };
  } catch (emailError) {
    console.error("error sending veriication email", emailError);
    return { success: false, message: "failed to send verification email" };
  }
}
