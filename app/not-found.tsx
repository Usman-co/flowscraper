import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function NotFoundPage() {
  return (
    <div className='flex items-center justify-center flex-col p-4 min-h-screen'>
      <div className="text-center">
        <h1 className="font-bold text-primary text-6xl mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Don&apos;t worry even the best data sometimes gets lost in the internet. 
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href={'/'} className='flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition-colors'>
          <ArrowLeft className='h-4 w-4 mr-2'/>
          Back to Dashboard
          </Link>
        </div>
      </div>
        <footer className="text-sm text-center mt-12 text-muted-foreground">
          If you beleive this is an error, please contact our support team.
        </footer>
    </div>
  )
}

export default NotFoundPage