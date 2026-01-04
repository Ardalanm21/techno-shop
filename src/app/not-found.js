import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div className='container mb-12'>
        <div className="flex justify-center flex-col items-center gap-4">
            <img className='w-[700px] h-auto' src="/images/404.webp" alt="Not Found" />
            <h1 className='text-primary text-3xl lg:text-[40px] font-black'>صفحه مورد نظر شما پیدا نشد!</h1>
            <Link href={'/'} className='py-3 px-8 text-xl rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200'>رفتن به صفحه اصلی</Link>
        </div>
    </div>
  )
}

export default page