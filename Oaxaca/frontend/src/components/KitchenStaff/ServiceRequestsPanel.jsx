import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Divider,
  Button,
  Chip,
  IconButton,
  Badge,
  Tooltip,
  CircularProgress
} from '@mui/material';
import { 
  Notifications as NotificationsIcon,
  TableRestaurant as TableIcon,
  AccessTime as AccessTimeIcon,
  CheckCircle as CheckCircleIcon,
  MoreVert as MoreVertIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const ServiceRequestsPanel = ({ serviceRequests, compact = false, onResolveRequest }) => {
  // Function to format time since status change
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
  
  // Function to get color based on urgency
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'low':
        return '#4caf50';
      case 'medium':
        return '#ff9800';
      case 'high':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  };
  
  // Handle resolve request
  const handleResolveRequest = (tableNumber) => {
    if (onResolveRequest) {
      onResolveRequest(tableNumber);
    }
  };
  
  // Sort service requests by urgency (high to low)
  const sortedRequests = [...serviceRequests].sort((a, b) => {
    const urgencyA = getUrgencyLevel(a);
    const urgencyB = getUrgencyLevel(b);
    
    const urgencyValues = { high: 3, medium: 2, low: 1, unknown: 0 };
    return urgencyValues[urgencyB] - urgencyValues[urgencyA];
  });

  return (
    <Paper 
      elevation={compact ? 1 : 3} 
      sx={{ 
        p: compact ? 2 : 3,
        height: compact ? 'auto' : '100%',
        overflow: 'auto'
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
          <NotificationsIcon sx={{ mr: 1 }} />
          Service Requests
        </Typography>
        
        <Badge 
          badgeContent={serviceRequests.length} 
          color="error"
          sx={{ '& .MuiBadge-badge': { fontSize: '0.8rem', height: '1.5rem', minWidth: '1.5rem' } }}
        />
      </Box>
      
      {serviceRequests.length > 0 ? (
        <List>
          {sortedRequests.map((table, index) => {
            const urgency = getUrgencyLevel(table);
            
            return (
              <React.Fragment key={table.tableNumber}>
                <ListItem 
                  sx={{ 
                    borderLeft: `4px solid ${getUrgencyColor(urgency)}`,
                    bgcolor: `${getUrgencyColor(urgency)}10`,
                    mb: 1,
                    borderRadius: '4px'
                  }}
                >
                  <ListItemIcon>
                    <TableIcon />
                  </ListItemIcon>
                  
                  <ListItemText
                    primary={
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        Table {table.tableNumber}
                        <Chip 
                          label={urgency.toUpperCase()}
                          size="small"
                          sx={{ 
                            ml: 1,
                            bgcolor: getUrgencyColor(urgency),
                            color: 'white',
                            fontSize: '0.7rem'
                          }}
                        />
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                        <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, fontSize: '1rem' }} />
                        <Typography variant="body2">
                          Requested {formatTimeSince(table)}
                        </Typography>
                      </Box>
                    }
                  />
                  
                  <ListItemSecondaryAction>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<CheckCircleIcon />}
                      onClick={() => handleResolveRequest(table.tableNumber)}
                      sx={{ 
                        borderColor: colors.secondary,
                        color: colors.secondary,
                        '&:hover': {
                          borderColor: colors.secondary,
                          bgcolor: `${colors.secondary}10`
                        }
                      }}
                    >
                      Resolve
                    </Button>
                  </ListItemSecondaryAction>
                </ListItem>
                
                {index < serviceRequests.length - 1 && !compact && <Divider variant="inset" component="li" />}
              </React.Fragment>
            );
          })}
        </List>
      ) : (
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: compact ? '100px' : '200px',
          flexDirection: 'column'
        }}>
          <CheckCircleIcon sx={{ fontSize: '3rem', color: '#4caf50', mb: 1 }} />
          <Typography color="text.secondary">
            No active service requests
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default ServiceRequestsPanel; 