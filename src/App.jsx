import { Routes, Route } from "react-router-dom";

import "./App.css";
import MainLayout from "./layout/MainLayout";
import ViewAbsen from "./pages/ViewAbsen";
import Login from "./pages/Login";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Dashboard" element={<MainLayout />} />
      <Route path="/laporan" element={<ViewAbsen />} />

    </Routes>
  );
}

export default App;
