import { useState } from 'react'


function Center() {
const [son, setSon] = useState(0)
function add(){
  if(son >0){
    setSon(son-1)

  }
}

  return (
    <>
   
      <h1>Hello</h1>
      
      <h2> {son} </h2>

      <button onClick={()=>setSon(son +1)}>Count +</button>
      <button onClick={()=>add() }>Count -</button>
      <button onClick={()=>setSon(0)}>Reset</button>

 
    </>

  )
}
export default Center