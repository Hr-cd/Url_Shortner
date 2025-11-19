import React from 'react'

const footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className='bg-purple-700 text-white flex justify-center px-5 items-center h-15 sticky bottom-0'>
      <p className='text-center'>Copyright &copy; {currentYear} | BitLinks - All Rights reserved</p>
    </footer>
  )
}

export default footer