
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Destination from './components/Destination'
import Crew from './components/Crew'
import Technology from './components/Technology'
import data from './data.json'
import { useState } from 'react'

function App() {
  const[activePage, setActivePage] = useState("home")
  
 
  return (
    <>
    <Navbar activePage={activePage} setActivePage={setActivePage} />
   { activePage === "home" && <Home /> }
   { activePage === "destination" && <Destination destinations={data['destinations']} /> }
   { activePage === "crew" && <Crew crew={data['crew']} /> }
   { activePage === "technology" && <Technology technology={data['technology']} /> }
    </>
  )
}

export default App
