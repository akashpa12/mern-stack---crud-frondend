
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import User from './Components/getuser/User';
import Adduser from './Components/AddUser/Adduser';
import UpdateUser from './Components/UpdateUser/UpdateUser';

function App() {
  return (
    <div>

      <BrowserRouter>
      <Routes>
        <Route path='/' element={<User/>}/>
        <Route path='/adduser' element={<Adduser/>}/>
        <Route path='/update/:id' element={<UpdateUser/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
