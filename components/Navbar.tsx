"use client";

import MyDrawer from "./MyDrawer"; // adjust the path if needed

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <div className="text-xl font-bold text-primary">Quicken</div>

        
         

        {/* Drawer for both mobile and desktop */}
        <div>
          <MyDrawer />
        </div>
      </div>
    </nav>
  );
}
