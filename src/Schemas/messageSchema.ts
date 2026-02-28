import {z} from "zod"

export const messageSchema=z.object({
    content:z
    .string()
    .min(20,"message should be atleast 20 charcters")
    .max(200,"message must be no longer than 200 charcters")
})