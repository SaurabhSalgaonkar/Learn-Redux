import './App.css'
import { Link, Outlet } from 'react-router-dom'
import { useState } from 'react';
import appStore from './utils/store';
import { Provider } from 'react-redux';

function App() {
  const [todoData, setTodoData] = useState([]);


  return (
    <>
      <Provider store={appStore}>
        <h1>My Todo Application</h1>
        <div>
          <Link to='/todo'>Todo</Link>
          <br />
          <Link to='/about'>About Todo</Link>
          <Outlet context={[todoData, setTodoData]} />
        </div>
      </Provider>
    </>
  )
}

export default App
