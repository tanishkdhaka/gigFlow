import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import MainLayout from "@/layouts/MainLayout";
import Register from "@/pages/Register";
import GigDetails from "@/pages/GigDetails";
import CreateGig from "@/pages/CreateGig";
import YourGigs from "@/pages/YourGigs";
import CheckBids from "@/pages/CheckBids";
import Notification from "@/pages/Notification";

export default function AppRoutes() {
  return (
    <Routes>
      {/* routes WITH navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/gig/:gigId" element={<GigDetails/>}/>
        <Route path="/createGig" element={<CreateGig/>} />
        <Route path="/yourGigs" element={<YourGigs/>} />
        <Route path="/checkBids/:gigId" element={<CheckBids/>} />
        <Route path="/notification" element={<Notification/>}/>
        
      </Route>

      {/* routes WITHOUT navbar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
