import { Loader2Icon } from 'lucide-react'
import React from 'react'

function loading() {
  return (
    <div className='flex items-center h-screen w-full justify-center'>
      <Loader2Icon size={30} className='animate-spin stroke-primary'/>
    </div>
  )
}

export default loading