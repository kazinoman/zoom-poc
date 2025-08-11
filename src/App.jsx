import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container mx-auto h-[880px] px-4">
      <div className="flex flex-col items-start justify-start h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-2xl shadow-lg p-8">
        <div className="flex flex-col lg:flex-row items-start w-full justify-between h-full ">
          {/* Left Section - Text & Buttons */}
          <div className="text-center lg:text-left space-y-6 max-w-lg">
            <h1 className="text-4xl lg:text-6xl font-bold text-white">Welcome to Our Platform</h1>
            <p className="text-lg text-gray-200">
              Build something amazing with our powerful tools and responsive design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
                Get Started
              </button>
              <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                Learn More
              </button>
            </div>
          </div>
          {/* Right Section - Image */}
          <div className="hidden lg:flex items-center justify-center mt-8 lg:mt-0">
            <img src={viteLogo} className="w-64 h-64" alt="Vite Logo" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full mb-4 gap-4">
          <div className="h-[200px] rounded-xl shadow-md bg-gradient-to-bl from-[#d9a7c7] to-[#fffcdc]"></div>
          <div className="h-[200px] rounded-xl shadow-md bg-gradient-to-r from-[#a1ffce] to-[#faffd1]"></div>
          <div className="h-[200px] rounded-xl shadow-md bg-gradient-to-r from-[#ff9a9e] to-[#fad0c4]"></div>
          <div className="h-[200px] rounded-xl shadow-md bg-gradient-to-tr from-[#e0c3fc] to-[#8ec5fc]"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-2">
          <div className="h-[200px] bg-gradient-to-r from-[#4e4376] to-[#2b5876] rounded-xl"></div>{" "}
          <div className="h-[200px] bg-gradient-to-r from-[#3a6186] to-[#89253e] rounded-xl"></div>{" "}
          <div className="h-[200px] bg-gradient-to-r from-[#232526] to-[#414345] rounded-xl"></div>{" "}
          <div className="h-[200px] bg-gradient-to-r from-[#355c7d] to-[#6c5b7b] rounded-xl"></div>{" "}
        </div>
      </div>
    </div>
  );
}

export default App;
