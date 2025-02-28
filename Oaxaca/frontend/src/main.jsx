import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import KitchenStaffUI from "./components/KitchenStaff/KitchenStaffUI";
import WaiterUI from "./components/Waiter/WaiterUI";
import CustomerTableView from "./components/Customer/CustomerTableView";
import "./styles.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <CustomerTableView /> },
      { path: "/waiter", element: <WaiterUI /> },
      { path: "/KitchenStaff", element: <KitchenStaffUI/> },
      { path: "/customer", element: <CustomerTableView /> }
    ]
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
