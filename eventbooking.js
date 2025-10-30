const express = require("express");
const mongoose = require("mongoose");
const dotenv = require('dotenv')
dotenv.config();
const app = express();

app.use(express.json());

// MongoDB Connection

const connectionString = `${process.env.MONGO_URL}`

mongoose
  .connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error(" MongoDB Connection Error:", err));


// Booking Schema & Model

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  event: { type: String, required: true },
  ticketType: { type: String, default: "Regular" },
  createdAt: { type: Date, default: Date.now },
});

const Booking = mongoose.model("Booking", bookingSchema);

// Routes

// CREATE - Add new booking
app.post("/api/bookings", async (req, res) => {
  try {
    const { name, email, event, ticketType } = req.body;

    if (!name || !email || !event) {
      return res.status(400).json({
        message: "Please provide name, email, and event.",
      });
    }

    const savedBooking= await Booking.create({ name, email, event, ticketType });
    // const savedBooking = await newBooking.save();

    res.status(201).json({
      message: "Booking created successfully",
      booking: savedBooking,
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating booking", error: err.message });
  }
});

//  READ - Get all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings", error: err.message });
  }
});

//  READ - Get booking by ID
app.get("/api/bookings/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Error fetching booking", error: err.message });
  }
});

//  UPDATE - Update participant details
app.put("/api/bookings/:id", async (req, res) => {
  try {
    const { name, email, event, ticketType } = req.body;
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { name, email, event, ticketType },
      { new: true, runValidators: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking updated successfully",
      booking: updatedBooking,
    });
  } catch (err) {
    res.status(500).json({ message: "Error updating booking", error: err.message });
  }
});

//  DELETE - Cancel a booking
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);

    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking cancelled successfully",
      deleted: deletedBooking,
    });
  } catch (err) {
    res.status(500).json({ message: "Error deleting booking", error: err.message });
  }
});

//  SEARCH - Get booking by email
app.get("/api/bookings/search", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Please provide email to search." });
    }

    const bookings = await Booking.find({ email: { $regex: email, $options: "i" } });

    if (bookings.length === 0) {
      return res.status(404).json({ message: "No bookings found for this email." });
    }

    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error searching booking", error: err.message });
  }
});

//  FILTER - Get bookings by event name
app.get("/api/bookings/filter", async (req, res) => {
  try {
    const { event } = req.query;

    if (!event) {
      return res.status(400).json({ message: "Please provide event name to filter." });
    }

    const bookings = await Booking.find({ event: { $regex: event, $options: "i" } });

    if (bookings.length === 0) {
      return res.status(404).json({ message: "No bookings found for this event." });
    }

    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error filtering bookings", error: err.message });
  }
});


// Start Server

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
