# Installation
npm init -y
npm i express
npm i mongoose
npm i dotenv
npm i nodemon

# Add your MongoDb URL

# RUN COMMAND
nodemon eventbooking.js

# Use Postman to test:

POST /api/bookings → Create booking

GET /api/bookings → Get all bookings

GET /api/bookings/:id → Get booking by ID

PUT /api/bookings/:id → Update booking

DELETE /api/bookings/:id → Delete booking

GET /api/bookings/search?email=xyz@gmail.com → Search by email

GET /api/bookings/filter?event=Synergia → Filter by event
