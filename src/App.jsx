import axios from 'axios'
import { Download } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`);
    setUserData(response.data);
    
  }

  useEffect(function(){
    getData();
  },[index])

  let printUserData = <h3 className='font-semibold text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>;

  if(userData.length>0)
  {
    printUserData = userData.map(function(ele,idx){

      return <div key={idx}>
      <Card ele={ele}/>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen p-4 text-white w-screen'>

      <div className='h-[90%] flex flex-wrap gap-4 px-18 py-2'>
        {printUserData}
      </div>
    
      <div className='gap-6 flex justify-center items-center p-4'>
        
        <button style={{opacity: index == 1 ? 0.5 : 1}} 
        className='active:scale-95 text-sm cursor-pointer px-4 py-2 font-semibold bg-amber-400 text-black rounded'
        onClick={()=>{
          if(index>1)
          {
            setIndex(index-1);
            setUserData([]);
          }
        }}>Prev</button> 
        
        <h3>{index}</h3>

        <button className='active:scale-95 text-sm cursor-pointer px-4 py-2 font-semibold bg-amber-400 text-black rounded'
        onClick={()=>{
          setIndex(index+1);
          setUserData([]);
        }}>Next</button>
      
      </div>

    </div>
  )
}

export default App