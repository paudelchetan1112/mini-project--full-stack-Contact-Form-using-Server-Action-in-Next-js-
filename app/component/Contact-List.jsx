import { deleteContact, getContacts, updateContact } from '@/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import React from 'react'

const ContactList =async () => {
    const contacts=await getContacts();
    console.log(contacts)
  return (
    <div className="space-y-6">
<div className="flex items-center justify-between">
    <h2 className="text-2xl fond-bold">Contact Message</h2>
    <Badge variant="secondary">{contacts.length} messages</Badge>
</div>
 {
    contacts.length===0?( 
        <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
                <Mail className="h-12 w-12 text-muted foreground mb-4 "/>
                <h3 className="text-lg font-semibold mb-2">
                    No Message Yet
                </h3>

           

            </CardContent>
        </Card>

    ):(
        <div className="grid gap-4">
            {
contacts.map((contact)=>{
  return (
    <Card  key={contact._id}>
    <CardHeader className="pb-3">
        <div className="flex items-start justify-between">

     
        <div>
        <CardTitle className="text-lg">{contact.subject}</CardTitle>
        <p className="text-sm text-muted-foreground">
            From: {contact.name}({contact.email})
        </p>
        </div>
        <Badge variant={contact.status==='new'?'default':'secondary'}>
            {contact.status}
        </Badge>
           </div>
    </CardHeader>
    <CardContent className="text-sm text-muted-foreground mb-1 ">
        {contact.message}


        <div className="flex justify-end gap-2 border border-gray-200 rounded-lg px-4 py-2 mt-3 ">
            {
                contact.status==="new"&&(
                    <form action ={
                        async ()=> {
                            "use server"
                            await updateContact(contact._id, "read")
                        }
                    }>
                        <Button variant="outline" size="sm" type="submit">
                            Marks as read 
                        </Button>
                        </form>
                    
                )
            }
{
                contact.status==="read"&&(
                    <form  action ={
                        async ()=> {
                            "use server"
                            await updateContact(contact._id, "replied")
                        }
                    }>
                        <Button variant="outline" size="sm" type="submit">
                          Marks as Replied
                        </Button>
                        </form>
                    
                )
            }
            <form action ={
                        async ()=> {
                            "use server"
                            await deleteContact(contact._id)
                        }}>
            <Button variant="outline" size="sm" type="submit">
                        Delete
                        </Button>
                        </form>
   </div>
    </CardContent>
    </Card>
  )
})
            }
           
        </div>
    )
 }
    </div>
  )
}

export default ContactList