import React, { useEffect, useState } from "react";
import { fetchOrders, updateOrderStatus } from "../../services/api";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders().then(setOrders);
  }, []);

  const handleUpdateStatus = (orderId, status) => {
    updateOrderStatus(orderId, status).then(() => {
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? { ...order, status } : order))
      );
    });
  };

  return (
    <div>
      <h2>Orders</h2>
      {orders.map((order) => (
        <div key={order.id} className="p-2 border-b">
          <p>{order.customerName}</p>
          <p>Status: {order.status}</p>
          <button onClick={() => handleUpdateStatus(order.id, "confirmed")}>Confirm</button>
          <button onClick={() => handleUpdateStatus(order.id, "canceled")}>Cancel</button>
        </div>
      ))}
    </div>
  );
};

export default OrderList;
