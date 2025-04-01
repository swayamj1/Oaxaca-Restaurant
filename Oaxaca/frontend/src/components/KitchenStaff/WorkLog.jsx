import React, { useEffect, useState } from "react";
import { Typography, Box } from "@mui/material";

const WorkLog = ({ order }) => {
  const [log, setLog] = useState([]);
  const [lastStatus, setLastStatus] = useState(null);

  useEffect(() => {
    if (order.status && order.status !== lastStatus) {
      // Only log new statuses, avoiding duplicates
      const timestamp = new Date().toLocaleTimeString();
      setLog((prevLog) => [
        ...prevLog,
        `${timestamp}: Stage "${order.status}"`,
      ]);
      setLastStatus(order.status); // Update the last logged status
    }
  }, [order.status, lastStatus]); // Track both the current status and the last logged status

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h5" gutterBottom>
        Work Log
      </Typography>
      {log.map((entry, index) => (
        <Typography key={index} variant="body1">
          {entry}
          
    
        </Typography>
      ))}
    </Box>
  );
};

export default WorkLog;

