import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <AppBar position="static" color="primary">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Cinemark Reservation
      </Typography>
      <Button color="inherit" component={Link} to="/movies">Movies</Button>
      <Button color="inherit" component={Link} to="/showtimes">Showtimes</Button>
      <Button color="inherit" component={Link} to="/reservations">Reservations</Button>
    </Toolbar>
  </AppBar>
);

export default Navbar;
