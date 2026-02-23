import { useState } from "react";


function Demo(){
    const userName='Danish'
    const isLogging=true;
    const list=['React','Angular','Vue']
    const [name,setName]=useState('')
    return (
        <>
         <h2>Demo Component for {userName}</h2>
         <p>{isLogging?name:'Guest'}</p>
         <input type="text" placeholder="Enter Your Name" value={name} onChange={(e)=>setName(e.target.value)}/>
         <ul>
            {list.map((item,index)=>{
                 return <li key={index}>{item}</li> 
                })}
            
         </ul>
        </>
       
    )
}
export default Demo;