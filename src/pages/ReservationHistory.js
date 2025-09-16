import React, { useEffect, useState } from 'react';
import { Typography, CircularProgress, Alert, List, ListItem, ListItemText, Box } from '@mui/material';

const API_URL = 'http://localhost:3000/reservations';

const ReservationHistory = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must be logged in to view reservations.');
      setLoading(false);
      return;
    }
    fetch(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch reservations');
        return res.json();
      })
      .then(data => {
        setReservations(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load reservation history.');
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress color="primary" />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Reservation History</Typography>
      <List>
        {reservations.map(r => (
          <ListItem key={r.id}>
            <ListItemText
              primary={`Movie: ${r.movieTitle} | Seat: ${r.seatNumber}`}
              secondary={`Showtime: ${r.showtime} | Reserved At: ${r.createdAt}`}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default ReservationHistory;
