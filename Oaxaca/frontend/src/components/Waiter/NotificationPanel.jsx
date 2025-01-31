import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../../services/api";

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications().then(setNotifications);
  }, []);

  return (
    <div>
      <h2>Notifications</h2>
      {notifications.map((notification, index) => (
        <div key={index} className="p-2 bg-yellow-100 border-b">
          <p>{notification.message}</p>
        </div>
      ))}
    </div>
  );
};

export default NotificationPanel;
