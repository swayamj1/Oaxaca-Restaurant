import React from "react";
import {
  Container,
  Breadcrumbs,
  Typography,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

function App() {
  return (
    <Container>
      <h1>Hello CS2800 Software Engineering!</h1>
      <Breadcrumbs>
        <Typography sx={{ color: "text.primary" }}>Home</Typography>
      </Breadcrumbs>

      <List>
        <ListItemButton href="/menu">
          <ListItemText>Menu</ListItemText>
        </ListItemButton>
        <ListItemButton href="/waiter-dashboard">
          <ListItemText>Waiter Dashboard</ListItemText>
        </ListItemButton>
      </List>
    </Container>
  );
}

export default App
