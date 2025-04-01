import React, { useState, useEffect } from 'react';

function TimeTracker() {
  const [order, setOrder] = useState({ status: '' }); // order object with status as a property
  const [changeTimes, setChangeTimes] = useState([]); // List of change times

  useEffect(() => {
    // When the status of the order changes, record the current time
    if (order.status !== '') {
      const currentTime = new Date().toLocaleString();
      setChangeTimes(prevTimes => [...prevTimes, currentTime]);
    }
  }, [order.status]); // Dependency array makes sure it runs when order.status changes

  return (
    <div>
      <input
        type="text"
        value={order.status}
        onChange={(e) => setOrder(prevOrder => ({ ...prevOrder, status: e.target.value }))} // Changes the status
        placeholder="Change order status"
      />
      <div>
        <h3>Change Times:</h3>
        <ul>
          {changeTimes.map((time, index) => (
            <li key={index}>{time}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TimeTracker;
