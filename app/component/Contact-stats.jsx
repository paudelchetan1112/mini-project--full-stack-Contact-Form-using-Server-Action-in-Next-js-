import { getContactStats } from '@/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

const ContactStats = async() => {
    const stats=await getContactStats()
    console.log("after calling")
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6 mt-6 ">
    
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                    Total
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold ">
                    {stats.total}
                </div>
                </CardContent>
        </Card>
  <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium ">
                    New
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-blue-500">
                    {stats.newCount}
                </div>
                </CardContent>
        </Card>
          <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                    read
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-orange-500">
                    {stats.readCount}
                </div>
                </CardContent>
        </Card>
         <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                    Replied
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-green-500">
                    {stats.repliedCount}
                </div>
                </CardContent>
        </Card>
    </div>
  )
}

export default ContactStats
