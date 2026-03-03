import React from 'react'
import { useTheme } from '../context/ThemeProvider.jsx'
function Themebtn( ) {
   
  const {themeMode,lightTheme,darkTheme} = useTheme();
     const handlechange = (e)=>{
             //console.log(e);

               const darkModeStatus = e.currentTarget.checked;
               console.log(darkModeStatus)
              if (darkModeStatus){
                  darkTheme();
              }
             else {
                 lightTheme();
              }
     }
  return (
    <label className="relative inline-flex items-center cursor-pointer">
            <input
                type="checkbox"
                value=""
                className="sr-only peer"
                onChange={handlechange}
            />
            <div className="w-11 h-6 bg-gray-200   rounded-full peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-red-500 after:border-blue-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
            <span className="ml-3 text-sm dark:text-white font-medium text-gray-900">Toggle Theme</span>
        </label>
  )
}

export default Themebtn
 