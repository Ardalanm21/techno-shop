import UserPanelLayout from '@/src/components/layouts/UserPanelLayout'
import DataTable from '@/src/components/templates/my-account/wishlist/DataTable'
import Title from '@/src/components/templates/my-account/Title'
import connectToDB from '@/src/configs/db'
import WishlistModel from '@/src/models/Wishlist'
import { redirect } from 'next/navigation'
import React from 'react'
import { authUser } from '@/src/utils/serverHelper'

async function page() {
  await connectToDB()
  const user = await authUser()
  if(!user){
    redirect("/login-register")
  }
  

  return (
    <UserPanelLayout>
        <Title title={"لیست‌علاقه‌مندی‌های‌من"}/>
        <DataTable />
    </UserPanelLayout>
  )
}

export default page