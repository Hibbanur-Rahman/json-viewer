import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "@/views/home/home";
const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </div>
  );
};

export default MainLayout;
