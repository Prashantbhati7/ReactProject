import { useState,useEffect } from 'react'
import {ThemeProvider} from './context/ThemeProvider.jsx'
import { Card,Themebtn } from './component';

function App() {
  //const {themeMode} = useTheme();

  const [themeMode,setThemeMode] = useState("light");
  const lightTheme = ()=>{
    setThemeMode('light');
  }
  const darkTheme = ()=>{
    setThemeMode('dark');
  }


  useEffect(() => {
    document.querySelector("html").classList.remove('light','dark');
    document.querySelector('html').classList.add(themeMode);
  }, [themeMode])
  

  return (
    <>
    <ThemeProvider value={{themeMode,lightTheme,darkTheme}}>
    <div className='bg-zinc-700 text-3xl text-center'>BAsic Theme Switcher </div>
    <div className='flex flex-wrap min-h-screen dark:bg-[#212121] items-center '>
      <div className="w-full">
      <div className="w-full max-w-smmx-auto
      flex justify-center mb-4">
      <Themebtn> </Themebtn>
      </div>
      
      <div className="w-full max-w-sm mx-auto">
     <Card/>
      </div>
    
      </div>
    </div>
    </ThemeProvider>
    </>
  )
}

export default App
