"use client"
import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import {useDebounceCallback } from 'usehooks-ts'
import axios,{AxiosError} from 'axios'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { signupSchema } from "@/Schemas/signupSchema"
import { ApiResponse } from "@/types/ApiResponse"
import { Loader2 } from "lucide-react"
import Link from "next/link"


export default function SignUp() {
  const [username,setUsername]=React.useState('')
  const [usernameMessage,setUsernameMessage]=React.useState('')
  const [isCheckingUsername,setIsCheckingUsername]=React.useState(false)  //checking user is present or not
  const [isSubmiting,setIsSubmiting]=React.useState(false)
  const debounced= useDebounceCallback(setUsername,300)
  const router= useRouter()
  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password:""
    },
  })
  React.useEffect(()=>{
    const checkUsernameUnique=async()=>{
      if(username){
        setIsCheckingUsername(true)
        setUsernameMessage('')
        try {
          const response= await axios.get(`/api/check-username-unique?username=${username}`)
          const msg=response.data.message
          setUsernameMessage(msg)
        } catch (error) {
          const AxiosError=error as AxiosError<ApiResponse>
          setUsernameMessage(AxiosError.response?.data.message?? "Error checking username")
        }finally{
          setIsCheckingUsername(false)
        }
      }
    }
    checkUsernameUnique()
  },[username])

  const onSubmit=async (data: z.infer<typeof signupSchema>)=> {
    setIsSubmiting(true)
    try {
      const response= await axios.post<ApiResponse>(`/api/signup`,data)
      
      toast("success",{
        description:response.data.message
      })
      router.replace(`/verify/${username}`)
      setIsSubmiting(false)
    } catch (err) {
      console.error("Error in signup of user",err)
       const AxiosError=err as AxiosError<ApiResponse>
       let errorMessage=AxiosError.response?.data.message
       toast("Signup failed",{
        description:errorMessage
       })
       setIsSubmiting(false)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>SignUp</CardTitle>
        <CardDescription>
          Join to Mystery Message
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="username"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Username
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    
                    placeholder="username"
                    onChange={(e)=>{
                      field.onChange(e)
                      debounced(e.target.value)
                    }}
                  />
                  {isCheckingUsername && <Loader2 className="animate-spin"/>}
                  <p className={`text-sm ${usernameMessage==="username is unique" ? 'text-green-500':'text-red-500'}`}>
                    testing:{usernameMessage}</p>
                </Field>
              )}
            />

             <Controller
              name="email"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    
                    placeholder="Email"
                  />
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    
                    placeholder="password"
                  />
                </Field>
                
              )}
              
            />
          </FieldGroup>
          
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
           <Button type="submit" form="form-rhf-demo" disabled={isSubmiting}>
            {
              isSubmiting? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                </>
              ):('SignUp')
            }
          </Button>
        </Field>
        <div>
          <p>Already have a member?{''}
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800" >SignIn</Link>
          </p>
        </div>
      </CardFooter>
    </Card>
    </div>
  )
}
