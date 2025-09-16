import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Container, AppBar, Toolbar, Button } from '@mui/material';
import theme from './theme';
import Movies from './pages/Movies';
import Showtimes from './pages/Showtimes';
import Reservations from './pages/Reservations';
import Login from './pages/Login';
import Register from './pages/Register';
import ReservationHistory from './pages/ReservationHistory';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Button color="inherit" component={Link} to="/movies">Movies</Button>
            <Button color="inherit" component={Link} to="/showtimes">Showtimes</Button>
            <Button color="inherit" component={Link} to="/reservations">Reservations</Button>
            {isLoggedIn && (
              <Button color="inherit" component={Link} to="/history">History</Button>
            )}
            <div style={{ flexGrow: 1 }} />
            {!isLoggedIn ? (
              <>
                <Button color="inherit" component={Link} to="/login">Login</Button>
                <Button color="inherit" component={Link} to="/register">Register</Button>
              </>
            ) : (
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            )}
          </Toolbar>
        </AppBar>
        <Container>
          <Routes>
            <Route path="/" element={<Navigate to="/movies" />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/showtimes" element={<Showtimes />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
            <Route path="/register" element={<Register onRegister={() => setIsLoggedIn(false)} />} />
            <Route path="/history" element={isLoggedIn ? <ReservationHistory /> : <Navigate to="/login" />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;
