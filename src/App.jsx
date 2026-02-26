import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./steps/Login";
import './app.css'

export default function App() {
  return (
    <BrowserRouter className="container">
      <Routes>
        <Route path="/" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}
