
import Counter from './Components/Counter';
import "./App.css";
import Myname from './Components/Myname';
import Formhandling from './Components/Formhandling';
import ToDo from './Components/ToDo';

import Menu from './Components/Menu';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div>
      <Menu />
      <br />
      <br />
      
        
      <Routes>
        <Route path='/counter' element={<Counter /> }></Route>
        
        <Route path='/myname' element ={<Myname />}></Route>
        <Route path='/formhandling' element={<Formhandling />}></Route>
        < Route path='/todo' element={<ToDo/>}></Route>
      </Routes>
      
      

    </div>
  );
}

export default App;
