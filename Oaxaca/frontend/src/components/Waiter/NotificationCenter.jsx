import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Badge,
  Alert,
  CircularProgress,
  Tooltip
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  CheckCircle as CheckCircleIcon,
  TableRestaurant as TableIcon,
  AccessTime as AccessTimeIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import axios from 'axios';
import { Client } from '@stomp/stompjs';

const NotificationCenter = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stompClient, setStompClient] = useState(null);

  // Fetch all tables to check for help requests
  const fetchTables = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/tables');
      setTables(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tables:', err);
      setError('Failed to load tables. Please try again.');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTables();

    // Set up WebSocket connection for real-time updates
    const client = new Client({
      brokerURL: 'ws://localhost:8080/ws',
      debug: function (str) {
        console.log('STOMP: ' + str);
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('Connected to WebSocket');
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
        fetchTables();
      }
    });

    client.activate();
    setStompClient(client);

    // Set up polling as a fallback
    const intervalId = setInterval(() => {
      fetchTables();
    }, 30000);

    return () => {
      clearInterval(intervalId);
      if (client) {
        client.deactivate();
      }
    };
  }, [fetchTables]);

  // Handle resolving help request
  const handleResolveHelp = async (tableNumber) => {
    try {
      console.log(`Resolving help request for table ${tableNumber}`);
      await axios.post(`http://localhost:8080/api/tables/${tableNumber}/resolve`);
      fetchTables();
    } catch (err) {
      console.error('Error resolving help request:', err);
    }
  };

  // Get tables that need help
  const tablesNeedingHelp = tables.filter(table => table.status === 'NEEDS_HELP');

  // Get status color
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

  // Format time since help request
  const formatTimeSince = (table) => {
    // In a real implementation, you would store the time when help was requested
    // For now, we'll just return a placeholder
    return '2 min ago';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
        <Button 
          variant="contained" 
          onClick={fetchTables}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <NotificationsIcon />
          Help Requests
        </Typography>
        
        <Badge 
          badgeContent={tablesNeedingHelp.length} 
          color="error"
          sx={{ ml: 2 }}
        >
          <NotificationsIcon />
        </Badge>
      </Box>

      {tablesNeedingHelp.length === 0 ? (
        <Alert severity="info">No active help requests</Alert>
      ) : (
        <Grid container spacing={3}>
          {tablesNeedingHelp.map((table) => (
            <Grid item xs={12} md={6} lg={4} key={table.id}>
              <Card 
                elevation={3}
                sx={{ 
                  borderLeft: '4px solid #f44336',
                  bgcolor: '#fff8f8'
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TableIcon />
                      Table {table.tableNumber}
                    </Typography>
                    <Chip 
                      label="Needs Help" 
                      color="error"
                      size="small"
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <AccessTimeIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Requested: {formatTimeSince(table)}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    <PersonIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                    Seats: {table.seats}
                  </Typography>
                  
                  <Divider sx={{ my: 1.5 }} />
                  
                  <Button 
                    variant="contained" 
                    color="success"
                    fullWidth
                    startIcon={<CheckCircleIcon />}
                    onClick={() => handleResolveHelp(table.tableNumber)}
                    sx={{ mt: 1 }}
                  >
                    Mark as Resolved
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" gutterBottom>
        All Tables Status
      </Typography>

      <Grid container spacing={2}>
        {tables.map((table) => (
          <Grid item xs={6} sm={4} md={3} lg={2} key={table.id}>
            <Tooltip title={`Status: ${table.status}`}>
              <Card 
                sx={{ 
                  textAlign: 'center', 
                  py: 1,
                  border: `2px solid ${getStatusColor(table.status)}`,
                  bgcolor: table.status === 'NEEDS_HELP' ? '#fff8f8' : 'white'
                }}
              >
                <CardContent sx={{ p: 1 }}>
                  <Typography variant="h6">
                    Table {table.tableNumber}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Seats: {table.seats}
                  </Typography>
                  <Typography sx={{ color: getStatusColor(table.status), fontWeight: 'bold', mt: 1 }}>
                    {table.status}
                  </Typography>
                </CardContent>
              </Card>
            </Tooltip>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default NotificationCenter; 