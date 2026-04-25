
import { Suspense, useState } from 'react';
import './App.css'
import Navbar from './component/Navbar/Navbar'
import Players from './component/Players/Players';
import { ToastContainer } from 'react-toastify';

const fetchPlayers = async () => {
     const res = await fetch('/playerData.json');
     return res.json(); 
}

function App() {
  const playersPromise = fetchPlayers();
  const [coin, setCoin] = useState(50000)
  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>
      

      <ToastContainer />
    </>
  )
}

export default App
