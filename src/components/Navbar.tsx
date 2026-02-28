'use client'
import { useSession,signOut} from 'next-auth/react'
import { User } from 'next-auth'
import Link from 'next/link'
import { Button } from './ui/button'

function Navbar() {
    const {data: session}=useSession()
    const user:User=session?.user as User        //assertion
  return (
    <nav className='mx-auto flex flex-col md:flex-row md:justify-between items-center'>
        <div>
            <a className='mx-3 sm:text-xl md:text-2xl font-bold mb-4 md:mb-0' href="#">Mystery Message</a>
            {
                session ?(
                    <>                    
                    <span className='mx-4 sm:mx-20 lg:mx-60 mt-2 sm:text-xl font-bold'>Welcome, {user?.username || user?.email }</span>
                    <Button className='w-full mt-2 md:w-auto md:ml-20' onClick={()=> signOut()}>Logout</Button>
                    
                    </>
                ) : (
                    <>
                    <span className='mx-4 sm:mx-20 lg:mx-80 mt-2 sm:text-xl font-bold'>Welcome</span>
                    <Link href='/sign-in'>
                        <Button className='w-full mt-2  md:w-auto'>Login</Button>
                    </Link>
                    </>
                )
            }
        </div>
    </nav>
  )
}

export default Navbar