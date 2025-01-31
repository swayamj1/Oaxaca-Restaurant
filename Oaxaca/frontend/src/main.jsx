import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import MenuApp from "./components/Menu/MenuApp";
import WaiterUI from "./components/Waiter/WaiterUI";
import "./styles.css";

const router = createBrowserRouter([
  { path: "/", element: <App /> }, // Home route
  { path: "/menu", element: <MenuApp /> }, // Route for Menu
  { path: "/waiter-dashboard", element: <WaiterUI /> }, // Route for Waiter Dashboard
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
