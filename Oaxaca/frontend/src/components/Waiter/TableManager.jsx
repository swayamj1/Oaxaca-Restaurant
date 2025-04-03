// React and utility hooks
import { useState, useEffect, useCallback } from 'react';

// MUI components for layout and design
import {
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Button,
} from '@mui/material';

// MUI icons for visual actions
import {
  TableRestaurant as TableIcon,
  NotificationsActive as HelpIcon,
  CheckCircle as ResolveIcon,
  ExitToApp as FreeIcon,
  Person as OccupyIcon,
} from '@mui/icons-material';

// Axios for API communication
import axios from 'axios';

// STOMP client for WebSocket support
import { Client } from '@stomp/stompjs';

/**
 * TableManager Component
 * 
 * Admin/Waiter view to monitor and control all tables.
 * Real-time updates via WebSocket and manual controls via REST API.
 */
function TableManager() {
  // State for list of tables and the WebSocket client
  const [tables, setTables] = useState([]);
  const [stompClient, setStompClient] = useState(null);

  /**
   * Fetch the current table status from the server
   */
  const fetchTables = useCallback(async () => {
    try {
      const response = await axios.get('/api/tables');
      setTables(response.data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    }
  }, []);

  /**
   * useEffect: runs once on mount
   * - Fetches initial table data
   * - Sets up and connects to WebSocket server using STOMP
   */
  useEffect(() => {
    fetchTables();

    const client = new Client({
      brokerURL: 'ws://localhost:8080/ws', // WebSocket server endpoint
      debug: (str) => console.log('STOMP: ' + str),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('Connected to WebSocket');

        // Subscribe to topic for real-time updates
        client.subscribe('/topic/tables', (message) => {
          try {
            const updatedTables = JSON.parse(message.body);
            setTables(updatedTables);
          } catch (error) {
            console.error('Error processing WebSocket message:', error);
          }
        });
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame);
        fetchTables(); // Fallback to manual fetch on WebSocket error
      }
    });

    client.activate();
    setStompClient(client);

    // Cleanup on unmount
    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, [fetchTables]);

  /**
   * Handles button actions like occupy, help, resolve, and free
   * @param {number} tableNumber - Table number
   * @param {string} action - Action to perform
   */
  const handleTableAction = async (tableNumber, action) => {
    try {
      await axios.post(`/api/tables/${tableNumber}/${action}`);
      fetchTables(); // Refresh after performing the action
    } catch (error) {
      console.error(`Error ${action} table:`, error);
    }
  };

  /**
   * Maps table status to a corresponding color
   * @param {string} status - Table status
   * @returns {string} - CSS color name
   */
  const getStatusColor = (status) => {
    switch (status) {
      case 'FREE':
        return 'green';
      case 'OCCUPIED':
        return 'orange';
      case 'NEEDS_HELP':
        return 'red';
      default:
        return 'grey';
    }
  };

  /**
   * JSX Rendering
   */
  return (
    <Box sx={{ padding: '20px' }}>
      {/* Header */}
      <Typography
        variant="h5"
        gutterBottom
        sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
      >
        <TableIcon />
        Table Management
      </Typography>

      {/* Grid of table cards */}
      <Grid container spacing={3}>
        {tables.map((table) => (
          <Grid item xs={12} sm={6} md={4} key={table.id}>
            <Card>
              <CardContent>
                {/* Table number */}
                <Typography
                  variant="h6"
                  component="div"
                  sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                >
                  <TableIcon />
                  Table {table.tableNumber}
                </Typography>

                {/* Seats and Status */}
                <Typography color="text.secondary">
                  Seats: {table.seats}
                </Typography>
                <Typography
                  sx={{
                    color: getStatusColor(table.status),
                    fontWeight: 'bold',
                    my: 1,
                  }}
                >
                  Status: {table.status}
                </Typography>

                {/* Action buttons based on current status */}
                <Box sx={{ mt: 2, display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {table.status === 'FREE' && (
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<OccupyIcon />}
                      onClick={() => handleTableAction(table.tableNumber, 'occupy')}
                      size="small"
                    >
                      Occupy
                    </Button>
                  )}
                  {table.status === 'OCCUPIED' && (
                    <Button
                      variant="contained"
                      color="warning"
                      startIcon={<HelpIcon />}
                      onClick={() => handleTableAction(table.tableNumber, 'help')}
                      size="small"
                    >
                      Request Help
                    </Button>
                  )}
                  {table.status === 'NEEDS_HELP' && (
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<ResolveIcon />}
                      onClick={() => handleTableAction(table.tableNumber, 'resolve')}
                      size="small"
                    >
                      Resolve Help
                    </Button>
                  )}
                  {table.status !== 'FREE' && (
                    <Button
                      variant="contained"
                      color="error"
                      startIcon={<FreeIcon />}
                      onClick={() => handleTableAction(table.tableNumber, 'free')}
                      size="small"
                    >
                      Free Table
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default TableManager;
