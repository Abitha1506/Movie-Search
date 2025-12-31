import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import MovieDetail from "./MovieDetail";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link className="logo" to="/">🏠 Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
 
    </div>
  );
}

export default App;
