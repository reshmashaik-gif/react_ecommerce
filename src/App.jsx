
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import UserDashboard from "./pages/UserDashboard";
import ProductDetail from "./pages/ProductDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddedProducts from "./pages/AddedProducts";
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import ChatAssistant from "./components/ChatAssistant";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
        <Route path="/productdetail/:id" element={<ProductDetail />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/addedproducts" element={<AddedProducts />} />
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/usersignup" element={<UserSignup />} />
      </Routes>
      <ChatAssistant />
    </>
  );
}
