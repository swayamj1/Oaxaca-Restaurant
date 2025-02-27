import React from "react";

const Sidebar = ({ setCurrentView }) => {
  return (
    <div className="w-1/4 bg-gray-200 p-4">
      <button onClick={() => setCurrentView("orders")} className="block w-full p-2">
        Orders
      </button>
      <button onClick={() => setCurrentView("menu")} className="block w-full p-2">
        Update Menu
      </button>
      <button onClick={() => setCurrentView("notifications")} className="block w-full p-2">
        Notifications
      </button>
    </div>
  );
};

export default Sidebar;
