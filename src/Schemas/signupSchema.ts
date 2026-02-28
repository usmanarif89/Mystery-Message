import {z} from "zod"

export const usernameValidation=z
    .string()
    .min(6,{message:"username mustbe atleast 6 letters"})
    .max(20,{message:"username mustbe no longer than 20 letters"})
    .regex(/^[a-zA-Z0-9_]+$/ ,"Username must not contain special characters")
     
export const signupSchema=z.object({
    username:usernameValidation,
    email:z.string().email({message:"Invalid email"}),
    password:z.string().min(6,{message:"password mustbe atleast 6 characters"})
})