import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count,setcount] = useState(0);        // useState() is a react hook that let you make a varaible and updater function which make the ui re-render when there is a change in the value of the varible
  //let count = 0;
  const prevMethod = (e)=>{     // UI will not update (NO re- rendering happens )
      count = count+1;           
      console.log(count);
  }
  const newMethodtoInc = (e)=>{        // This method will update the ui (do re-rendering )  whereever the varible is used its value get updated 
    setcount(count+1);              // this will update only one time 
    setcount(count+2);               // they all are updating same "count" useState() will create a batch of all them and will see that they all are doing same work so execute only one last one 
    setcount(count+3);

    // setcount((prevcount)=>{         // this can update as many time as you want using no of updater function with callbacks 
    //   return prevcount+1;
    // })
    // setcount((prevcount)=>{      // Both updater functions will work  because this is updating the prev given by previous updater function 
    //   return prevcount+1; 
    // })
  }
  const MethodToDec = (e)=>{
    setcount((prevcount)=>{
      if (prevcount) return prevcount-1;
      else return 0;
    })
  }
  return (
    <>
     <h1>First Project </h1>
     <h3>Couter Value : {count} </h3>
     <button onClick={newMethodtoInc}>Increase Counter {count} </button>
     <br />
     <button onClick={MethodToDec}>Deccrrease Counter {count} </button>
    </>
  )
}

export default App


// usestate() give a statevariable and setter function to update that state variable , whenever the value of statevarible is changed usign setter function react reacts and re-render with new updated values of state variable 