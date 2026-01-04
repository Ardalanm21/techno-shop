import Link from 'next/link'
import React from 'react'
import Breadcrumbs from './BreadCrumb'

function TitlePage({page, link}) {
  return (
    <>
    <div className="container rounded-2xl my-4">
        <div className="w-full bg-[url('/images/bg-section_page.svg')] bg-no-repeat bg-cover  flex flex-col py-8 rounded-xl items-center justify-center gap-4">
            <h1 className='text-3xl text-white '>{page}</h1>
            <div className="w-full flex justify-center">
                <Breadcrumbs items={[{label:"خانه", href:"/"}, {label:"فروشگاه", href:"/shop"}]} textClass='text-white' secondTextClass='text-secondry/20' separator='/' key={1}/>
            </div>
        </div>
    </div>
    </>
  )
}

export default TitlePage