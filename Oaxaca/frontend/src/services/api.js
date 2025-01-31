export const fetchMenu = async () => {
    const response = await fetch("/api/menu");
    return response.json();
  };
  
  export const updateMenu = async (menu) => {
    await fetch("/api/menu", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(menu),
    });
  };
  
  export const fetchOrders = async () => {
    const response = await fetch("/api/orders");
    return response.json();
  };
  
  export const updateOrderStatus = async (orderId, status) => {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };
  
  export const fetchNotifications = async () => {
    const response = await fetch("/api/notifications");
    return response.json();
  };
  