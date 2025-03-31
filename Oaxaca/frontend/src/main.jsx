import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import KitchenStaffUI from "./components/KitchenStaff/KitchenStaffUI";
import WaiterUI from "./components/Waiter/WaiterUI";
import CustomerRoutes from "./components/Customer/CustomerRoutes";
import ManagerUI from "./components/Manager/ManagerUI";
import StaffLogin from "./components/StaffLogin/staffPinPad.jsx";
import "./styles.css";
import "./PinPad.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <CustomerRoutes /> },
      { path: "/waiter", element: <WaiterUI /> },
      { path: "/KitchenStaff", element: <KitchenStaffUI/> },
      { path: "/manager", element: <ManagerUI /> },
      { 
        path: "/customer/*", 
        element: <CustomerRoutes /> 
      },
      { path: "/staff-login", element: <StaffLogin />}
    ]
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
