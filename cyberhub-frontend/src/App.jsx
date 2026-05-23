import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] flex flex-col items-center justify-center font-sans text-white">
      <h1 className="text-5xl font-extrabold text-cyan-400 drop-shadow-[0_0_20px_rgba(0,255,255,0.7)] mb-4">
        CYBERHUB 2026
      </h1>
      <p className="text-gray-500 mb-8 text-lg tracking-wide">UX Engineer & Java Developer Project</p>

      <button className="bg-transparent text-fuchsia-500 border border-fuchsia-500 font-bold px-8 py-3 rounded-md transition-all duration-300 hover:bg-fuchsia-500 hover:text-black hover:shadow-[0_0_25px_rgba(255,0,255,0.8)] tracking-wider">
        START STUDYING
      </button>
    </div>
  );
}

export default App;
