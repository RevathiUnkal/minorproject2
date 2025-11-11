import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import MainPage from "./components/MainPage";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import MLPrediction from "./pages/MLPrediction";
import Doctors from "./pages/Doctors";
import HeartCare from "./pages/HeartCare";
import Checkout from "./pages/Checkout";
import Medication from "./pages/Medication";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import LabConsult from "./pages/LabConsult";
import Nutrition from "./pages/Nutrition";
import Emergency from "./pages/Emergency";
import Home from "./pages/Home";
import OpenAIChat from "./pages/OpenAI";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import { CartProvider } from "./Context/CartContext";

function App() {
  const userInfo = localStorage.getItem("userInfo");
  const isLoggedIn = userInfo ? JSON.parse(userInfo).token : null;

  return (
    <CartProvider>
      {isLoggedIn && <Navbar />}
      <Routes>
        {/* Routes for unauthenticated users */}
        <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Routes for authenticated users */}
        <Route path="/main" element={isLoggedIn ? <MainPage /> : <Navigate to="/login" />} />
        <Route path="/home" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/predict" element={isLoggedIn ? <MLPrediction /> : <Navigate to="/login" />} />
        <Route path="/check-health" element={isLoggedIn ? <MLPrediction /> : <Navigate to="/login" />} />
        <Route path="/find-doctor" element={isLoggedIn ? <Doctors /> : <Navigate to="/login" />} />
        <Route path="/heart-care" element={isLoggedIn ? <HeartCare /> : <Navigate to="/login" />} />
        <Route path="/medication" element={<Medication />} />
        <Route path="/cart" element={isLoggedIn ? <Cart /> : <Navigate to="/login" />} />
        <Route path="/checkout" element={isLoggedIn ? <Checkout /> : <Navigate to="/login" />} />
        <Route path="/lab-consult" element={isLoggedIn ? <LabConsult /> : <Navigate to="/login" />} />
        <Route path="/nutrition" element={isLoggedIn ? <Nutrition /> : <Navigate to="/login" />} />
        <Route path="/emergency" element={isLoggedIn ? <Emergency /> : <Navigate to="/login" />} />
        <Route path="/services" element={isLoggedIn ? <Services /> : <Navigate to="/login" />} />
        <Route path="/contact" element={isLoggedIn ? <Contact /> : <Navigate to="/login" />} />
        <Route path="/chatbot" element={isLoggedIn ? <OpenAIChat /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isLoggedIn ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/orders" element={isLoggedIn ? <Orders /> : <Navigate to="/login" />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
