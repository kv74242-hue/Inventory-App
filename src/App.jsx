import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import InventoryApp from './components/InventoryApp'
import Card from './components/Card'
function App() {
 return (
  <Card title='inventory-app'>
    <InventoryApp/>
  </Card>
 )
}

export default App
