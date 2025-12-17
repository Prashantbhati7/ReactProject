
import { Login, Profile } from "./Components"
import UserContextProvider from "./context/UserContextProvider"


function App() {
  
  return (
    <UserContextProvider>
     <div>Context Api Usage </div>
     <Login></Login>
     <Profile/>
    </UserContextProvider>
  )
}

export default App
