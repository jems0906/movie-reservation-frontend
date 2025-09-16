import React, { useEffect, useState } from 'react';
import { Typography, Grid, Button, CircularProgress, Alert, TextField, Box } from '@mui/material';

const SEATS_API = 'http://localhost:3000/api/seats';
const RESERVE_API = 'http://localhost:3000/api/reserve';

const Reservations = () => {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [name, setName] = useState('');
  const [reserved, setReserved] = useState(false);
  const [reserveError, setReserveError] = useState('');
  const [reserveLoading, setReserveLoading] = useState(false);

  useEffect(() => {
    fetch(SEATS_API)
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setSeats(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load seats.');
        setLoading(false);
      });
  }, []);

  const handleReserve = () => {
    setReserveError('');
    setReserveLoading(true);
    fetch(RESERVE_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ seatId: selectedSeat, name })
    })
      .then(res => {
        setReserveLoading(false);
        if (!res.ok) throw new Error('Reservation failed');
        return res.json();
      })
      .then(() => {
        setReserved(true);
      })
      .catch(() => {
        setReserveError('Reservation failed. Please try again.');
      });
  };

  return (
    <>
      <Typography variant="h4" sx={{ mt: 4, mb: 2, color: '#fff' }}>
        Seat Selection & Reservation
      </Typography>
      {loading && <CircularProgress color="primary" />}
      {error && <Alert severity="error">{error}</Alert>}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        {seats.map(seat => (
          <Grid item xs={6} sm={3} md={2} key={seat.id}>
            <Button
              variant={seat.reserved ? 'outlined' : (selectedSeat === seat.id ? 'contained' : 'outlined')}
              color={seat.reserved ? 'secondary' : 'primary'}
              disabled={seat.reserved || reserved}
              onClick={() => setSelectedSeat(seat.id)}
              sx={{ minWidth: 56, minHeight: 56 }}
            >
              {seat.number}
            </Button>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mb: 2 }}>
        <TextField
          label="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={reserved}
        />
        <Button
          variant="contained"
          color="primary"
          sx={{ ml: 2 }}
          disabled={!selectedSeat || !name || reserved || reserveLoading}
          onClick={handleReserve}
        >
          {reserveLoading ? <CircularProgress size={24} color="inherit" /> : 'Reserve'}
        </Button>
      </Box>
      {reserved && (
        <Alert severity="success">
          Reservation successful for seat {seats.find(s => s.id === selectedSeat)?.number}!
        </Alert>
      )}
      {reserveError && (
        <Alert severity="error">{reserveError}</Alert>
      )}
    </>
  );
};

export default Reservations;
