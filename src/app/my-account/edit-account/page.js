import UserPanelLayout from '@/src/components/layouts/UserPanelLayout'
import Detail from '@/src/components/templates/my-account/edit-account/Detail'
import Title from '@/src/components/templates/my-account/Title'
import React from 'react'

function page() {
  return (
    <UserPanelLayout>
        <Title title={"جزئیات‌حساب"}/>
        <Detail/>
    </UserPanelLayout>
  )
}

export default page