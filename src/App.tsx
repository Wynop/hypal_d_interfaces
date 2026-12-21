import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/HomePage'
import HistoryPage from './pages/HistoryPage'
import Profile from './pages/ProfilePage'
import ItemPage from './pages/ItemPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path='/profile' element={<Profile /> }/>
        <Route path="/item/:code" element={<ItemPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
