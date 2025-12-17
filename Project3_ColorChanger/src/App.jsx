import { useState } from 'react'
import ColorButton from './ColorButton'
function App() {
  const colors = ['red','blue','black','orange','indigo','yellow','pink','green'];
  const [bgcolor,setbgcolor] = useState('black');

  return (
     <div className='h-full flex flex-col duration-500 justify-end' style={{backgroundColor:bgcolor}}>
      <div className="colorOoptions flex gap-[20px] mt-2  flex-row justify-center items-center h-[200px]">
        {colors.map((col,idx)=>{
          return <ColorButton color={col} key={idx} bgupdaterfunction={setbgcolor}></ColorButton>
        })} 
      </div>
     </div>
  )
}

export default App;
