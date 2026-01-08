import { Button } from '@/components/ui/button'
import Link from 'next/link'
import ContactList from '../component/Contact-List'
import React from 'react'
import ContactStats from '../component/Contact-stats'

const page = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <Link href={"/"}>
          <Button varienat={"outline"} size={"sm"} className={"mb-4   text-gray-800 border bg-transparent border-gray-300 cursor-pointer hover:text-gray-900 hover:bg-gray-200  "}>
            Back To Form

          </Button>
          </Link>
          <div>
               <ContactStats/>
          <ContactList/>
       
          </div>
        </div>
      </div>
       
    </div>
  )
}

export default page
