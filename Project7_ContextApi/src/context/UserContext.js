//import React from 'react';


//const UserContext = React.createContext()

import {createContext, useContext} from 'react'

const UserContext = createContext();

export const useUserContext = () => useContext(UserContext);      // custom hook to use the context in other components

export default UserContext;        // for every context we can make a provider and everything wrapped inside it got the access to this context 