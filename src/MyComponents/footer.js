import React from 'react'

const footer = () => {
  let footerStyle ={
    position: "relative",
    top: "50vh",
    width: "100%" ,
  }
  return (
    <footer className='bg-dark text-light' style={footerStyle}>
      <p className='text-center'>
      CopyRight &copy; MyTodoslist.com
      </p>
      
    </footer>
  )
}

export default footer
