import { useState ,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DiscreateSlider from './DiscreateSlider.jsx'
function App() {
  const [password,setpassword] = useState("");
  const [length,setlength] = useState(0);
  const [num,setnums] = useState(false);
  const [symbol,setsymbol] = useState(false);
  const passRef = useRef(null);
  const PasswordGenrator = (length,num,symbol)=>{
    console.log(`passgenerator recieved  lenght : ${length} num : ${num} and symbol : ${symbol} `);
    const domainalpah = 'qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM';
    const domainnum = '1234567890';
    const domainsymbol = '!@#$%^&*(){}[]|\/?';
    let pass = ""
    for (let i = 0 ;i < length ;i++){      // 0 - alph , 1 - num , 2 - symbol 
      let choice = 0;
      if (num && symbol){
        choice = Math.floor(Math.random()*3);
      }
      else if (num){
        choice = Math.floor(Math.random()*2);
      }
      else if (symbol){
        choice = Math.floor(Math.random()*2); 
        if (choice ==1 ) choice = 2;
      }
      console.log("choice is ",choice);
      if (choice == 0){
        pass+= domainalpah[Math.floor(Math.random()*(domainalpah.length))];
      }
      if (choice == 1){
        pass+= domainnum[Math.floor(Math.random()*(domainnum.length))];
      }
      if (choice == 2){
        pass+= domainsymbol[Math.floor(Math.random()*(domainsymbol.length))];
      }
    }
    console.log("pass generatored is ",pass);
    return pass;
  }
  const handlechange = (e)=>{
    setlength(e.target.value)
    console.log(length);
  }
  // console.log(PasswordGenrator(8,true,true));
  const handleNumchange = (e)=>{
    setnums((prev)=>{
      
        return !prev

    })
  }
  const handlesymbolhange = (e)=>{
    setsymbol((prev)=>{
      
      return !prev;
    })
  }
  useEffect(()=>{
    console.log("length is ",length,"num : ",num," symbol : " , symbol);
    let pass  = PasswordGenrator(length,num,symbol);
    
    setpassword(pass);
  },[length,num,symbol])

  const copyPassToClipboard = ()=>{
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }


  return (
    <>
      <h1 className='text-shadow-violet-300 text-center m-1 text-4xl'>PassWord Generator </h1>

      <div className="box bg-neutral-400 h-[100px] rounded-2xl">
        <div className="generatedpass" >pass : <input type="text" value={password} className='bg-red-200' readOnly ref={passRef}  /> <button onClick={copyPassToClipboard} className='bg-blue-600 border-2 transitiion delay-105 duration-350 ease-in-out active:scale-50 rounded-sm '>Copy</button> </div>
        <div className='flex flex-col'>
        <label htmlFor="length">Select Password length : {length}
         <input type="range" className='cursor-pointer' id='length' step={1} min={0}  max={25}  value={length} onChange={handlechange} />
         </label>
         <label htmlFor="Numbers"> Numberes :
         <input className='accent-pink-500 ' type="checkbox" id='Numbers' value={num}  onChange={handleNumchange}/>
          </label>
         <label htmlFor="symbols"> symbolx :
         <input type="checkbox" id='Numbers' value={symbol}  onChange={handlesymbolhange}/>
          </label>
         </div>
      </div> 
    </>
  )
}

export default App
