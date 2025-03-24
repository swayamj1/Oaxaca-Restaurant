import { Link, Outlet } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';

function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Oaxaca Restaurant
          </Typography>
          <Button color="inherit" component={Link} to="/customer">
            Customer View
          </Button>
          <Button color="inherit" component={Link} to="/staff-login">
            Staff Login
          </Button>
        </Toolbar>
      </AppBar>
      <Outlet />
    </>
  );
}
/*<Button color="inherit" component={Link} to="/KitchenStaff">
  Kitchen Staff View
</Button>
<Button color="inherit" component={Link} to="/waiter">
  Waiter View
</Button>*/

export default App;
