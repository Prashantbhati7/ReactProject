import {useContext , createContext, useState} from 'react';

export const ThemeContext = createContext({
    themeMode:"light",
    darkTheme:()=>{},
    lightTheme:()=>{}
})


// const  ThemeProvider = ({children})=>{
//     const [themeMode,setthemeMode] = useState("light");
//     const darkTheme = ()=>{
//         setthemeMode("dark");
//     }
//     const lightTheme = ()=> {
//         setthemeMode("light");
//     }

//     return (
//         <ThemeContext.Provider value={{themeMode,darkTheme,lightTheme}}>
//         {children}
//         </ThemeContext.Provider>
//     )


// }
// export default ThemeProvider;

export const ThemeProvider = ThemeContext.Provider;

export const useTheme =() =>{
    return useContext(ThemeContext);
}
