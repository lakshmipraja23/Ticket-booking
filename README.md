  # Event Ticket Booking & Seat Selection #
  
Project Main Goal !
The goal of this project is to create an interactive seat booking application for events where users can:
1.View available seats
2.Select a seat
3.Book it for themselves
4.See which seats are already booked
5.The project focuses on user-friendly interface, real-time seat status, and minimalistic design.

Features !

1.Interactive seat map with 50 seats (5 rows × 10 seats)
2.Select and change your seat before confirming
3.Displays booked seats with persona names
4.Minimalistic warm-colored design for better UX
5.Backend using SQLite ensures fast and lightweight database management

Technologies Used !

1.Node.js – Backend runtime
2.Express – API server for handling booking requests
3.SQLite – Database to store seat information
4.HTML / CSS / JS – Frontend for seat selection and booking

How it Works!

1.Database Initialization – database.js creates tickets.db with seats if not already present.
2.Server Start – server.js runs the Express server on http://localhost:3000.
3.Frontend Interaction – Users open index.html in the browser:
4.Select a persona
5.Click a seat to book
6.can change selection before confirming
7.Backend Booking – Server updates the SQLite database and returns seat status.
8.Seat Status Update – Frontend updates seat colors and shows booked personas in real-time.
