"use server"
import {dbConnect} from "@/lib/db"
import Contact from "@/model/Contact"
import { revalidatePath, unstable_cache } from "next/cache";
export async function createContact(formData){
    console.log("i'm in server action ")
    try{
        await dbConnect();
        const name=formData.get("name")
        const email=formData.get("email")
        const subject=formData.get("message")
        const message=formData.get("message")

if(!name.trim()||!subject.trim()||!email.trim()||!message.trim()){
return {
    success:false, 
    error:"All fields are required "
}
}
const contact =await Contact.create({
    name:name.trim(), 
    email:email.trim().toLowerCase(), 
    subject:subject.trim(), 
    message:message.trim(), 
})
return {
    success:true, 
    message:"message sent successfully", 
    contactId:contact._id.toString()
}

    }
    catch(error){
        console.log("Error creating contact", error )

    }
}


export async function getContacts(){
try{
    await dbConnect()
    const contacts=await Contact.find({}).sort({createdAt:-1}).lean();

    return contacts.map((contact)=> ({
        ...contact, 
        _id:contact._id.toString(), 
        createdAt:contact.createdAt, 
        updatedAt:contact.updatedAt, 

}))
}
catch(error){
console.log("Error fetching contacts", error)
return []
}

}


export async function updateContact (contactId, status){
    console.log(status)
    try{
        await dbConnect();
      await Contact.findByIdAndUpdate(contactId, {status})
      revalidatePath("/contacts")
      return {success:true}
    }
    catch(error){
        console.log("Error Updating contact status:", error)
        return {success:false, error:"failed to Update Status"}
    }
}
export async function getContactStats(){
  
    const getCachedStats=unstable_cache(
        async()=>{
        
            await dbConnect()
          
            const total=await Contact.countDocuments()
            const newCount=await Contact.countDocuments({status:"new"})
            const readCount=await Contact.countDocuments({
                status:"read"
            })
           const repliedCount =await Contact.countDocuments({
                status:"replied"
            }, 
   
        )
    
             return {total, newCount, readCount, repliedCount}
        }, 
        ["contact-stats"], 
        {tags:["contact-stats"]}
    )
 
    return getCachedStats()
}
export async function deleteContact(contactId) {
    try{
await dbConnect();
const deleteContact=await Contact.findByIdAndDelete(contactId)
if(deleteContact.success){

}
    revalidatePath("/contacts")
      return {success:true}
    }
    catch(error){
        console.log("Error Updating contact status:", error)
        return {success:false, error:"failed to Update Status"}
    }
    
}