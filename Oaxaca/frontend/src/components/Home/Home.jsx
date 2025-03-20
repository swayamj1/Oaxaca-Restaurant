import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="p-4">
      <h1>Welcome to the Restaurant App</h1>
      <div className="mt-4">
        <Link to="/menu" className="block p-2 bg-blue-500 text-white rounded">
          View Menu (Customer)
        </Link>
        <Link to="/waiter" className="block p-2 bg-green-500 text-white rounded mt-2">
          Waiter UI
        </Link>
      </div>
    </div>
  );
};

export default Home;
