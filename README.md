# Movie Reservation Frontend

A React frontend for the Movie Reservation System. Users can sign up, log in, browse movies, view showtimes, reserve seats, and manage their reservations. Admins can manage movies and showtimes via the backend.

## Features

- User authentication (JWT)
- Browse movies and showtimes
- Seat selection and reservation
- View reservation history (protected)
- Responsive Material UI design
- Login and registration pages

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. The app will run at [http://localhost:3001](http://localhost:3001) by default (or another port if specified).

## Configuration

- The frontend expects the backend API to be running at `http://localhost:3000`.
- If your backend runs on a different URL or port, update the API URLs in the source files (e.g., `src/pages/Movies.js`, `src/pages/Showtimes.js`, etc.).

## Usage

- Register a new account or log in with an existing user.
- Browse movies and showtimes.
- Reserve seats for available showtimes.
- View your reservation history (requires login).

## Project Structure

- `src/pages/` — Main pages (Movies, Showtimes, Reservations, Login, Register, ReservationHistory)
- `src/components/` — Reusable UI components (e.g., Navbar)
- `src/theme.js` — Custom Material UI theme

## Notes

- Use the JWT token (handled automatically after login) for protected routes.
- For admin features (movie/showtime management), use the backend/admin interface.

## Example Users

- Admin: `admin` / `adminpass`
- User: `user1` / `userpass`