import React, { useEffect, useState } from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, CardActionArea, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, CircularProgress, Alert } from '@mui/material';

const API_URL = 'http://localhost:3000/api/movies';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load movies.');
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Typography variant="h4" color="primary" sx={{ mt: 4, mb: 2 }}>
        Now Showing
      </Typography>
      {loading && <CircularProgress color="primary" />}
      {error && <Alert severity="error">{error}</Alert>}
      <Grid container spacing={3}>
        {movies.map(movie => (
          <Grid item xs={12} sm={6} md={4} key={movie.id}>
            <Card>
              <CardActionArea onClick={() => setSelectedMovie(movie)}>
                <CardMedia
                  component="img"
                  height="350"
                  image={movie.poster}
                  alt={movie.title}
                />
                <CardContent>
                  <Typography variant="h6">{movie.title}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Dialog open={!!selectedMovie} onClose={() => setSelectedMovie(null)}>
        <DialogTitle>{selectedMovie?.title}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {selectedMovie?.description}
          </DialogContentText>
          <img src={selectedMovie?.poster} alt={selectedMovie?.title} style={{ width: '100%', marginTop: 16 }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedMovie(null)} color="primary">Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Movies;
