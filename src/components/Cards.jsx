import React from 'react'

const Cards = (props) => {
    console.log(props);
    
  return (
    <div>
      <a href={props.elem.url}> 
      <div className='h-61 w-61 m-1 rounded-3xl overflow-hidden '>
      <img src={props.elem.download_url} className='h-full w-full'/>
     </div>
      </a>
     <h1 className='mx-6'>{props.elem.author}</h1>
    </div>
  )
}

export default Cards
