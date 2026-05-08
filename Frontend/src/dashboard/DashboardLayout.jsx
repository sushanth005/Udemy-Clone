import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import Sidebar from "./Sidebar";
import ContactSupport from "../Components/ContactSupport";

export default function DashboardLayout() {
  const [showSupport, setShowSupport] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
        <Sidebar onSupportClick={() => setShowSupport(true)} />
        <div className="flex-1 p-6 bg-gray-50">
          <Outlet />
        </div>
      </div>
      {showSupport && <ContactSupport onClose={() => setShowSupport(false)} />}
    </div>
  );
}

