import React, { useState } from 'react'

function Sathii() {
    const[msg,setmsg]=useState(false);
    let msg22;
    if(msg){
        msg22="sucesss";
    }else{
        msg22="plese log inn";
    }
    
  return (
    <div>
      <h1>{msg22}</h1>
      <button onClick={()=>setmsg(!msg)}>{!msg?"longin":"logout"}</button>

    </div>
  )
}

export default Sathii
