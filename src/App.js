import './App.css';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import { Routes, Route } from "react-router-dom";
import ProductsPage from './pages/ProductsPage';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';


function App() {
  return (
    <>
     <Navbar/>
      <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<HomePage/>} />
      <Route path="/products" element={<ProductsPage/>} />
      <Route path="/details" element={<ProductDetails/>} />
    </Routes>
    </>
  );
}

export default App;
