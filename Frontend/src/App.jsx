import { BrowserRouter, Route, Routes } from 'react-router-dom'
import "./index.css"
import Fruits from './pages/Fruits'
import FruitsAdd from './pages/Fruits.Add'
import FruitsUpdate from './pages/FruitsUpdate'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Fruits />} />
        <Route path="/add" element={<FruitsAdd />} />
        <Route path="/update/:id" element={<FruitsUpdate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

