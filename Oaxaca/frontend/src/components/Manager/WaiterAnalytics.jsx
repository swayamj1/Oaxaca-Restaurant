import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Chip,
  Avatar
} from '@mui/material';
import {
  Analytics as AnalyticsIcon,
  HelpOutline as HelpIcon,
  Lightbulb as SuggestionIcon,
  TableRestaurant as TableIcon
} from '@mui/icons-material';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

// Mock data for waiters
const mockWaiters = [
  {
    id: 1,
    name: "John Smith",
    helpRequestsSolved: 45,
    suggestionsMade: 28,
    assignedTables: [1, 2, 3],
    performance: 92
  },
  {
    id: 2,
    name: "Maria Garcia",
    helpRequestsSolved: 52,
    suggestionsMade: 35,
    assignedTables: [4, 5, 6],
    performance: 95
  },
  {
    id: 3,
    name: "David Wilson",
    helpRequestsSolved: 38,
    suggestionsMade: 20,
    assignedTables: [7, 8],
    performance: 88
  },
  {
    id: 4,
    name: "Sarah Johnson",
    helpRequestsSolved: 41,
    suggestionsMade: 30,
    assignedTables: [9, 10, 11],
    performance: 90
  }
];

const WaiterAnalytics = () => {
  // Calculate total metrics
  const totalHelpRequests = mockWaiters.reduce((sum, waiter) => sum + waiter.helpRequestsSolved, 0);
  const totalSuggestions = mockWaiters.reduce((sum, waiter) => sum + waiter.suggestionsMade, 0);
  const averagePerformance = mockWaiters.reduce((sum, waiter) => sum + waiter.performance, 0) / mockWaiters.length;

  return (
    <Box>
      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: colors.light }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <HelpIcon sx={{ color: colors.primary, mr: 1 }} />
                <Typography variant="h6" color={colors.dark}>
                  Help Requests Solved
                </Typography>
              </Box>
              <Typography variant="h3" color={colors.primary}>
                {totalHelpRequests}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total help requests solved by all waiters
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: colors.light }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SuggestionIcon sx={{ color: colors.secondary, mr: 1 }} />
                <Typography variant="h6" color={colors.dark}>
                  Suggestions Made
                </Typography>
              </Box>
              <Typography variant="h3" color={colors.secondary}>
                {totalSuggestions}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total suggestions made by all waiters
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: colors.light }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AnalyticsIcon sx={{ color: colors.accent, mr: 1 }} />
                <Typography variant="h6" color={colors.dark}>
                  Average Performance
                </Typography>
              </Box>
              <Typography variant="h3" color={colors.accent}>
                {averagePerformance.toFixed(1)}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Overall waiter performance score
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Detailed Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Waiter</TableCell>
              <TableCell align="center">Help Requests</TableCell>
              <TableCell align="center">Suggestions</TableCell>
              <TableCell align="center">Assigned Tables</TableCell>
              <TableCell align="right">Performance</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockWaiters.map((waiter) => (
              <TableRow key={waiter.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ mr: 2, bgcolor: colors.primary }}>
                      {waiter.name.charAt(0)}
                    </Avatar>
                    {waiter.name}
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    icon={<HelpIcon />}
                    label={waiter.helpRequestsSolved}
                    size="small"
                    sx={{ bgcolor: colors.light }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Chip
                    icon={<SuggestionIcon />}
                    label={waiter.suggestionsMade}
                    size="small"
                    sx={{ bgcolor: colors.light }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                    {waiter.assignedTables.map((table) => (
                      <Chip
                        key={table}
                        icon={<TableIcon />}
                        label={`Table ${table}`}
                        size="small"
                        sx={{ bgcolor: colors.light }}
                      />
                    ))}
                  </Box>
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <Box sx={{ width: 100, mr: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={waiter.performance}
                        sx={{
                          height: 8,
                          borderRadius: 5,
                          bgcolor: '#e0e0e0',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: waiter.performance >= 90 ? '#4caf50' : 
                                    waiter.performance >= 80 ? '#ff9800' : '#f44336',
                          },
                        }}
                      />
                    </Box>
                    {waiter.performance}%
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default WaiterAnalytics; 