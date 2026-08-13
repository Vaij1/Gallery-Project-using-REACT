import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cards from './components/Cards';

const App = () => {
  const [userData, setUserData] = useState([]);
  const [pageNo, setPageNo] = useState(1);


  const getData=async ()=>{
  let response=await axios.get(`https://picsum.photos/v2/list?page=${pageNo}&limit=30`)
  setUserData(response.data);
    }


    let imgSection=<h3 className='text-amber-300 font-semibold absolute top-1/2 bottom-1/2 left-1/3right-1/2'>Loading...</h3>
    if(userData.length>0){
    imgSection=userData.map((elem,idx)=>{
     return <div> 
      <Cards elem={elem}/>
     </div>
    })}


    useEffect(()=>{
      getData();
    },[pageNo])


  return (
    <div className='bg-black h-screen text-white overflow-auto relative'>
      {/* <button onClick={getData} className='bg-amber-300 rounded-2xl text-black p-2 m-2 active:scale-95'>Click me!!</button> */}
      <div className='flex flex-wrap gap-5 justify-center items-center p-1.5'>
        {/* <h1>{pageNo}</h1> */}
      {imgSection}
      </div>
      
      <div className="flex justify-center items-center"> 
      <button onClick={()=>{if(pageNo>1){setPageNo(pageNo-1);setUserData([])};
      }} className='bg-amber-400 text-black rounded-2xl p-3 px-5 my-5'>Prev
      </button>
      <h1 className='p-2 text-amber-400 font-semibold  '>Page: {pageNo}</h1>
      <button onClick={()=>{setPageNo(pageNo+1);setUserData([]);
      }} className='bg-amber-400 text-black rounded-2xl p-3 px-5 '>Next</button>
      </div>
    </div>
  )
}
export default App 
