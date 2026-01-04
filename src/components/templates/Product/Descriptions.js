import React from 'react'

function Descriptions({fullDescription}) {
  return (
    <div className=''>
        <h2 className='text-color_text font-bold text-2xl mt-6 mb-3'>توضیحات</h2>
        <p className='text-neutral-gray-8 text-sm leading-7'>{fullDescription || ""}</p>
    </div>
  )
}

export default Descriptions