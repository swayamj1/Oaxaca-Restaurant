// React imports
import { useState, useEffect } from 'react';

// MUI (Material-UI) Components for UI styling and layout
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Grid,
  Card,
  CardContent,
} from '@mui/material';

// MUI Icons for better visual representation
import {
  TableRestaurant as TableIcon,
  NotificationsActive as HelpIcon,
  Person as OccupyIcon,
} from '@mui/icons-material';

// HTTP client for API calls
import axios from 'axios';

// STOMP client for WebSocket communication
import { Client } from '@stomp/stompjs';

/**
 * CustomerTableView Component
 * This component displays a real-time list of restaurant tables, their current status,
 * and allows customers to occupy a table or request help.
 */
function CustomerTableView() {
  // Local state hooks
  const [tables, setTables] = useState([]);         // List of tables fetched from backend
  const [error, setError] = useState('');           // Error message state
  const [success, setSuccess] = useState('');       // Success message state
  const [stompClient, setStompClient] = useState(null); // STOMP client instance for WebSocket

  /**
   * Fetch all tables from the API
   */
  const fetchTables = async () => {
    try {
      const response = await axios.get('/api/tables');
      setTables(response.data); // Update state with table data
    } catch (error) {
      setError('Failed to fetch tables'); // Handle API error
    }
  };

  /**
   * useEffect Hook
   * Runs once on component mount:
   * - Fetches tables
   * - Initializes and connects WebSocket client (STOMP over WebSocket)
   */
  useEffect(() => {
    fetchTables(); // Initial fetch

    const client = new Client({
      brokerURL: 'ws://localhost:8080/ws', // WebSocket server endpoint
      debug: function (str) {
        console.log('STOMP: ' + str);
      },
      reconnectDelay: 5000, // Reconnect after 5 seconds if disconnected
      heartbeatIncoming: 4000, // Heartbeat to detect dropped connections
      heartbeatOutgoing: 4000,
      onConnect: () => {
        // Subscribe to topic and update tables in real-time
        client.subscribe('/topic/tables', (message) => {
          try {
            const updatedTables = JSON.parse(message.body);
            setTables(updatedTables);
          } catch (error) {
            console.error('Error processing WebSocket message:', error);
          }
        });
      },
    });

    client.activate();         // Connect to the WebSocket
    setStompClient(client);    // Save client instance

    return () => {
      if (client) {
        client.deactivate();   // Disconnect on component unmount
      }
    };
  }, []);

  /**
   * Handle Table Actions (Occupy or Help)
   * @param {number} tableNumber - The table number
   * @param {string} action - Either 'occupy' or 'help'
   */
  const handleTableAction = async (tableNumber, action) => {
    setError('');
    setSuccess('');

    try {
      await axios.post(`/api/tables/${tableNumber}/${action}`);
      setSuccess(
        action === 'occupy'
          ? 'Table occupied successfully! You can now request help if needed.'
          : 'Help request sent! A waiter will be with you shortly.'
      );
      fetchTables(); // Refresh table list after action
    } catch (error) {
      setError(error.response?.data?.message || `Failed to ${action} table`);
    }
  };

  /**
   * Get Status Color based on Table Status
   * @param {string} status - 'FREE', 'OCCUPIED', or 'NEEDS_HELP'
   * @returns {string} - Color string for styling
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
   * JSX Render
   */
  return (
    <Container>
      <Box sx={{ padding: '20px' }}>
        {/* Page Title */}
        <Typography
          variant="h4"
          gutterBottom
          sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}
        >
          <TableIcon />
          Customer Table Service
        </Typography>

        {/* Grid of Tables */}
        <Grid container spacing={3}>
          {tables.map((table) => (
            <Grid item xs={12} sm={6} md={4} key={table.id}>
              <Card>
                <CardContent>
                  {/* Table Number */}
                  <Typography
                    variant="h6"
                    component="div"
                    sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                  >
                    <TableIcon />
                    Table {table.tableNumber}
                  </Typography>

                  {/* Table Seats and Status */}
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

                  {/* Action Buttons based on Status */}
                  <Box sx={{ mt: 2, display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {table.status === 'FREE' && (
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<OccupyIcon />}
                        onClick={() => handleTableAction(table.tableNumber, 'occupy')}
                        size="small"
                      >
                        Occupy Table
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
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Display Success or Error Alerts */}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {success}
          </Alert>
        )}
      </Box>
    </Container>
  );
}

export default CustomerTableView;
