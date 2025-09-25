import React from "react";
import Navbar from "./Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-gray-800">Welcome to My Website</h1>
        <p className="mt-4 text-gray-600">Click the navbar links to see the active highlight.</p>
      </div>
    </div>
  );
}

export default App;
