import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  Chip, 
  Card, 
  CardContent,
  Divider,
  Button,
  Badge,
  Tooltip,
  IconButton
} from '@mui/material';
import { 
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  PriorityHigh as PriorityHighIcon,
  People as PeopleIcon,
  TableRestaurant as TableIcon,
  AccessTime as AccessTimeIcon,
  HelpOutline as HelpOutlineIcon
} from '@mui/icons-material';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const TableOverview = ({ tables, compact = false, onResolveHelp }) => {
  
  // Function to get color based on table status
  const getStatusColor = (status) => {
    switch (status) {
      case 'FREE':
        return '#4caf50';
      case 'OCCUPIED':
        return '#2196f3';
      case 'NEEDS_HELP':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  };
  
  // Function to get icon based on table status
  const getStatusIcon = (status) => {
    switch (status) {
      case 'FREE':
        return <CheckCircleIcon />;
      case 'OCCUPIED':
        return <PeopleIcon />;
      case 'NEEDS_HELP':
        return <PriorityHighIcon />;
      default:
        return <HelpOutlineIcon />;
    }
  };
  
  // Function to format time since last status change
  const formatTimeSince = (table) => {
    if (!table.lastStatusChangeTime) return 'Unknown';
    
    const lastStatusTime = new Date(table.lastStatusChangeTime);
    const now = new Date();
    const diffMs = now - lastStatusTime;
    
    // Less than a minute
    if (diffMs < 60000) {
      return 'Just now';
    }
    
    // Less than an hour
    if (diffMs < 3600000) {
      const minutes = Math.floor(diffMs / 60000);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    }
    
    // Less than a day
    if (diffMs < 86400000) {
      const hours = Math.floor(diffMs / 3600000);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    
    // More than a day
    const days = Math.floor(diffMs / 86400000);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };
  
  // Calculate urgency level based on time since last status change
  const getUrgencyLevel = (table) => {
    if (table.status !== 'NEEDS_HELP') return null;
    
    if (!table.lastStatusChangeTime) return 'unknown';
    
    const lastStatusTime = new Date(table.lastStatusChangeTime);
    const now = new Date();
    const diffMs = now - lastStatusTime;
    
    // Less than 2 minutes
    if (diffMs < 120000) {
      return 'low';
    }
    
    // Less than 5 minutes
    if (diffMs < 300000) {
      return 'medium';
    }
    
    // More than 5 minutes
    return 'high';
  };
  
  // Function to handle resolve help button click
  const handleResolveHelp = (tableNumber) => {
    if (onResolveHelp) {
      onResolveHelp(tableNumber);
    }
  };
  
  // Group tables by status for stats
  const freeTablesCount = tables.filter(table => table.status === 'FREE').length;
  const occupiedTablesCount = tables.filter(table => table.status === 'OCCUPIED').length;
  const helpTablesCount = tables.filter(table => table.status === 'NEEDS_HELP').length;
  
  return (
    <Paper 
      elevation={compact ? 1 : 3} 
      sx={{ 
        p: compact ? 2 : 3,
        height: compact ? 'auto' : '100%'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography 
          variant={compact ? "h6" : "h5"} 
          sx={{ 
            color: colors.dark,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <TableIcon sx={{ mr: 1 }} />
          Table Overview
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Free Tables">
            <Chip 
              icon={<CheckCircleIcon />} 
              label={`Free: ${freeTablesCount}`} 
              size="small" 
              sx={{ bgcolor: '#e8f5e9', color: '#2e7d32' }}
            />
          </Tooltip>
          
          <Tooltip title="Occupied Tables">
            <Chip 
              icon={<PeopleIcon />} 
              label={`Occupied: ${occupiedTablesCount}`} 
              size="small" 
              sx={{ bgcolor: '#e3f2fd', color: '#1565c0' }}
            />
          </Tooltip>
          
          <Tooltip title="Tables Needing Help">
            <Badge badgeContent={helpTablesCount} color="error">
              <Chip 
                icon={<PriorityHighIcon />} 
                label="Needs Help" 
                size="small" 
                sx={{ bgcolor: '#ffebee', color: '#c62828' }}
              />
            </Badge>
          </Tooltip>
        </Box>
      </Box>
      
      <Grid container spacing={2}>
        {tables.map((table) => {
          const urgencyLevel = getUrgencyLevel(table);
          
          return (
            <Grid item xs={12} sm={compact ? 6 : 3} key={table.tableNumber}>
              <Card 
                sx={{ 
                  height: '100%',
                  borderLeft: `4px solid ${getStatusColor(table.status)}`,
                  bgcolor: table.status === 'NEEDS_HELP' ? '#fff8e1' : 'white',
                  boxShadow: urgencyLevel === 'high' ? '0 0 8px #f44336' : undefined
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6" component="div">
                      Table {table.tableNumber}
                    </Typography>
                    <Chip 
                      icon={getStatusIcon(table.status)} 
                      label={table.status.replace('_', ' ')} 
                      size="small"
                      sx={{ 
                        bgcolor: getStatusColor(table.status),
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary">
                    Seats: {table.seats}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <AccessTimeIcon fontSize="small" sx={{ color: 'text.secondary', mr: 0.5 }} />
                    <Typography variant="body2" color="text.secondary">
                      {formatTimeSince(table)}
                    </Typography>
                  </Box>
                  
                  {table.status === 'NEEDS_HELP' && (
                    <Box sx={{ mt: 2 }}>
                      <Button 
                        variant="outlined" 
                        color="primary" 
                        fullWidth
                        onClick={() => handleResolveHelp(table.tableNumber)}
                      >
                        RESOLVE HELP
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
        
        {tables.length === 0 && (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography color="text.secondary">
                No tables available
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Paper>
  );
};

export default TableOverview; 