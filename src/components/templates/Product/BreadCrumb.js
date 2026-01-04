import Link from 'next/link'
import React from 'react'

function BreadCrumb({productName}) {
    
  return (
    <div className='flex items-center pt-8 pb-4'>
        <Link className='text-color_text text-sm' href={'/'}>خانه</Link>/
        <Link className='text-color_text text-sm' href={'/'}>لپ‌تاپ</Link>/
        <span className='text-secondary/50 text-sm line-clamp-1'>{productName}</span>
    </div>
  )
}

export default BreadCrumb