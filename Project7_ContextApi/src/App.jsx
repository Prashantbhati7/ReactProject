

import { Login, Profile } from "./Components"
import OtherPage from "./Components/OtherPage";
import {BrowserRouter,Routes,Route} from 'react-router-dom';

function App() {
  return (
    
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Login/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/otherpage" element={<OtherPage/>}/>
        
      </Routes>
      </BrowserRouter>
    
  )
}

export default App
