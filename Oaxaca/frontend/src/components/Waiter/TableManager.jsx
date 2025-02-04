import { useState, useEffect, useCallback } from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  IconButton,
  Box,
  Button,
} from '@mui/material';
import { 
  TableRestaurant as TableIcon,
  NotificationsActive as HelpIcon,
  CheckCircle as ResolveIcon,
  ExitToApp as FreeIcon,
  Person as OccupyIcon,
} from '@mui/icons-material';
import axios from 'axios';
import { Client } from '@stomp/stompjs';

function TableManager() {
  const [tables, setTables] = useState([]);
  const [stompClient, setStompClient] = useState(null);

  const fetchTables = useCallback(async () => {
    try {
      const response = await axios.get('/api/tables');
      setTables(response.data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    }
  }, []);

  useEffect(() => {
    fetchTables();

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

    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, [fetchTables]);

  const handleTableAction = async (tableNumber, action) => {
    try {
      await axios.post(`/api/tables/${tableNumber}/${action}`);
      fetchTables();
    } catch (error) {
      console.error(`Error ${action} table:`, error);
    }
  };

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

  return (
    <Box sx={{ padding: '20px' }}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <TableIcon />
        Table Management
      </Typography>

      <Grid container spacing={3}>
        {tables.map((table) => (
          <Grid item xs={12} sm={6} md={4} key={table.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TableIcon />
                  Table {table.tableNumber}
                </Typography>
                <Typography color="text.secondary">
                  Seats: {table.seats}
                </Typography>
                <Typography sx={{ color: getStatusColor(table.status), fontWeight: 'bold', my: 1 }}>
                  Status: {table.status}
                </Typography>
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