# Reading List and Space Booking

A full-stack library application that allows users to manage a reading list,
register / login securely, and book study spaces without double-booking.

Built with React (frontend) and NestJS (backend).

Repository: `reading-list-and-space-booking`

---

## Features

### Reading List
- Add books to a personal reading list
- Remove books from the list
- Clear the entire list
- Reading list persists in `localStorage`
- Reading list count shown in the Navbar
- Dedicated Reading List page at `/reading-list`

### Authentication
- Register with name, email and password
- Login with email and password
- JWT token stored in `localStorage`
- Protected routes redirect to `/login` when not authenticated

### Space Booking
- Book a study space by selecting space, date, start time and end time
- Booking requires login (JWT sent as `Bearer` token)
- Backend returns `409 Conflict` if the slot is already booked
- Frontend shows a friendly message for conflicts

---

## Tech Stack

**Frontend:**
- React + Vite
- React Router
- Context API + useReducer
- Fetch API

**Backend:**
- NestJS
- JWT Authentication
- REST API

---

## Project Structure
