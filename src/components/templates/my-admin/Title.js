import React from 'react'

function Title({title}) {
  return (
    <div className="w-full">
        <h2 className="text-[26px]  relative font-bold text-black p-1 pb-4 before:absolute before:right-0 before:bottom-0 before:w-[110px] before:h-[6px] before:rounded-[10px] before:bg-gradient-to-l before:from-primary before:to-transparent before:content-['']">{title}</h2>
    </div>
  )
}

export default Title