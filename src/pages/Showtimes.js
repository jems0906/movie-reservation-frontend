import React, { useEffect, useState } from 'react';
import { Typography, Grid, Card, CardContent, CircularProgress, Alert } from '@mui/material';

const API_URL = 'http://localhost:3000/api/showtimes'; // Updated backend URL

const Showtimes = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setShowtimes(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load showtimes.');
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Typography variant="h4" color="secondary" sx={{ mt: 4, mb: 2 }}>
        Showtimes
      </Typography>
      {loading && <CircularProgress color="secondary" />}
      {error && <Alert severity="error">{error}</Alert>}
      <Grid container spacing={3}>
        {showtimes.map(st => (
          <Grid item xs={12} sm={6} md={4} key={st.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{st.movie}</Typography>
                <Typography>Time: {st.time}</Typography>
                <Typography>Theatre: {st.theatre}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Showtimes;
