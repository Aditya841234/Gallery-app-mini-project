import React, { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';
import Card from './components/Card';


const App = () => {


  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)


  
  const getData = async ()=>{
       const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)

       setUserData(response.data)

       
  }

  useEffect(function(){
     getData()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'> Loading...... </h3>

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return <div key={idx}>
        <Card  elem={elem} />
      </div>
    
    
    })     
    
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      
      

      <div className='flex h-[80%] flex-wrap gap-4 p-2'>
         {printUserData} 
      </div>

      <div className='flex justify-center items-center p-4 gap-6'>
           <button  style={{opacity:index==1 ? 0.4 : 1}}
            onClick={()=>{
               if(index>1){
                 setIndex(index-1);
                  setUserData([]);
                }
               
               }} 
                className='bg-amber-400 text-black  text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold'>
                Prev
           </button>
           <h2>page {index}</h2>
           <button 
              onClick={()=>{
                
                 if(index<99){
                     setIndex(index+1);
                     setUserData([])
                 }
                  
              
              }}
             className='bg-amber-400 text-black text-sm cursor-pointer  rounded px-4 py-2 font-semibold'>
              Next
              
            </button>

      </div>
    </div>
  )
}

export default App
