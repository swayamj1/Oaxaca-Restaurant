import { useState, useEffect } from 'react';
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
import { 
  TableRestaurant as TableIcon,
  NotificationsActive as HelpIcon,
  Person as OccupyIcon,
} from '@mui/icons-material';
import axios from 'axios';
import { Client } from '@stomp/stompjs';

function CustomerTableView() {
  const [tables, setTables] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [stompClient, setStompClient] = useState(null);

  const fetchTables = async () => {
    try {
      const response = await axios.get('/api/tables');
      setTables(response.data);
    } catch (error) {
      setError('Failed to fetch tables');
    }
  };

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
        client.subscribe('/topic/tables', (message) => {
          try {
            const updatedTables = JSON.parse(message.body);
            setTables(updatedTables);
          } catch (error) {
            console.error('Error processing WebSocket message:', error);
          }
        });
      }
    });

    client.activate();
    setStompClient(client);

    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, []);

  const handleTableAction = async (tableNumber, action) => {
    setError('');
    setSuccess('');
    
    try {
      const response = await axios.post(`/api/tables/${tableNumber}/${action}`);
      setSuccess(action === 'occupy' ? 
        'Table occupied successfully! You can now request help if needed.' :
        'Help request sent! A waiter will be with you shortly.');
      fetchTables();
    } catch (error) {
      setError(error.response?.data?.message || `Failed to ${action} table`);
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
    <Container>
      <Box sx={{ padding: '20px' }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
          <TableIcon />
          Customer Table Service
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
