import React from 'react';
import {useState} from 'react';
import UserContext from './userContext';


const UserContextProvider = ({children})=>{
        const [user,setuser] = useState(null);
        return (
            <UserContext.Provider value={{user,setuser}}>             {/* wrapping childrens as it is inside usercontext provider  */}  
                {children}
            </UserContext.Provider>
        )
}

export default UserContextProvider;