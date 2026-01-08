"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { createContact } from '@/actions'

const ContactForm = () => {

    const [isSubmitting, setIsSubmitting]=useState(false)
    const [message, setMessage]=useState("")
    const [success, setSuccess]=useState(false)

 async function onSubmit(formData) {
  try {
    setIsSubmitting(true);
    setMessage("");

    const result = await createContact(formData);

    if (result.success) {
      setSuccess(true);
      setMessage("Message sent successfully!");


      const form = document.getElementById("contact-form");
      if (form) form.reset();

 
    } else {
      setMessage(result.error || "Something went wrong");
    }
  } catch (error) {
    console.error("Submission error:", error);
    setMessage("Network error. Please try again later.");
  } finally {
    setIsSubmitting(false);
  }
}
  return (
  <Card className="w-full max-w-2xl mx-auto">
  <CardHeader>
    <CardTitle > Contact Us</CardTitle>

  </CardHeader>
  <CardContent>
    {
        message&& (
            <div className= {`mb-6 p-4 rounded ${success?"bg-green-50 text-green-800":"text-red-800 bg-red-50 "} `}>{message}</div>
        )
    }
    <form action={onSubmit} id ="contact-fo0rm " className="space-y-6 ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="space-y-2">
    <Label htmlFor="name">Name</Label>
    <Input id="name" name="name" type="text" required disabled={isSubmitting}/> 
</div>
<div className="space-y-2">
    <Label htmlFor="email" className="text-gray-800">Email</Label>
    <Input id="email" name="email" type="email" required disabled={isSubmitting}/> 
</div>
    </div>
<div className="space-y-2">
    <Label htmlFor="subject" className="text-gray-800">Subject</Label>
    <Input id="subject" name="subject" type="subject" required disabled={isSubmitting}/> 
</div>

<div className="space-y-2">
    <Label htmlFor="message" className="text-gray-800">Message</Label>
   <Textarea id="message" name="message" required disabled={isSubmitting} className="min-h-30"></Textarea>
</div>
    <Button type="submit" disabled={isSubmitting} className="w-full cursor-pointer">
        {isSubmitting?"Sending...":"Send Message"}
    </Button>
    </form>
  </CardContent>
  </Card>
  )
}

export default ContactForm
