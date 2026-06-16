import Booking from '../models/Booking.js';
import Stall from '../models/Stall.js';
import Exhibition from '../models/Exhibition.js';
import { generateTicketNumber, buildQRData, generateQRImage, processVirtualPayment } from '../utils/ticketUtils.js';

// ─────────────────────────────────────────────────────────────────
// POST /api/bookings
// Exhibitor requests a stall booking + virtual payment in one shot
// ─────────────────────────────────────────────────────────────────
export const createBooking = async (req, res) => {
  try {
    const { stallId } = req.body;

    // 1. Validate stall
    const stall = await Stall.findById(stallId).populate('exhibition');
    if (!stall) {
      return res.status(404).json({ success: false, message: 'Stall not found.' });
    }

    if (stall.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: `Stall is currently ${stall.status} and cannot be booked.`,
      });
    }

    // 2. Validate exhibition is open
    const exhibition = stall.exhibition;
    if (!['published', 'ongoing'].includes(exhibition.status)) {
      return res.status(400).json({
        success: false,
        message: 'This exhibition is not accepting bookings right now.',
      });
    }

    // 3. Check exhibitor hasn't already booked in same exhibition
    const existingBooking = await Booking.findOne({
      exhibition: exhibition._id,
      exhibitor: req.user._id,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active booking in this exhibition.',
      });
    }

    // 4. Virtual payment
    const paymentResult = processVirtualPayment(stall.price);

    // 5. Generate ticket number
    const ticketNumber = generateTicketNumber();

    // 6. Create booking first to get real _id
    const booking = await Booking.create({
      exhibition: exhibition._id,
      stall: stall._id,
      exhibitor: req.user._id,
      payment: {
        amount: stall.price,
        currency: 'INR',
        status: 'paid',
        method: 'virtual',
        transactionId: paymentResult.transactionId,
        paidAt: paymentResult.paidAt,
      },
      status: 'confirmed',
      ticketNumber,
    });

    // 7. Build QR payload with real bookingId
    const qrData = buildQRData({
      bookingId: booking._id,
      ticketNumber,
      exhibitorName: req.user.name,
      stallNumber: stall.stallNumber,
      exhibitionTitle: exhibition.title,
      amount: stall.price,
    });

    // 8. Generate actual QR code image (base64)
    const qrImage = await generateQRImage(qrData);

    // 9. Save both qrData and qrImage back to booking
    booking.qrData = qrData;
    booking.qrImage = qrImage;
    await booking.save();

    // 10. Mark stall as booked
    await Stall.findByIdAndUpdate(stallId, {
      status: 'booked',
      bookedBy: req.user._id,
    });

    // 11. Return populated booking
    const populated = await Booking.findById(booking._id)
      .populate('stall', 'stallNumber size zone price')
      .populate('exhibition', 'title venue startDate endDate')
      .populate('exhibitor', 'name email companyName');

    res.status(201).json({ success: true, booking: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// GET /api/bookings/my
// Exhibitor sees their own bookings
// ─────────────────────────────────────────────────────────────────
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ exhibitor: req.user._id })
      .populate('stall', 'stallNumber size zone price')
      .populate('exhibition', 'title venue startDate endDate status')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// GET /api/bookings/:id
// Get single booking — exhibitor (own) or admin (any)
// ─────────────────────────────────────────────────────────────────
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('stall', 'stallNumber size zone price gridRow gridCol')
      .populate('exhibition', 'title venue startDate endDate status')
      .populate('exhibitor', 'name email companyName phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    // Exhibitor can only see their own
    if (req.user.role === 'exhibitor' && booking.exhibitor._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// GET /api/bookings  (Admin only)
// All bookings with optional filters
// ─────────────────────────────────────────────────────────────────
export const getAllBookings = async (req, res) => {
  try {
    const { status, exhibition } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (exhibition) filter.exhibition = exhibition;

    const bookings = await Booking.find(filter)
      .populate('stall', 'stallNumber size zone price')
      .populate('exhibition', 'title venue')
      .populate('exhibitor', 'name email companyName')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// PATCH /api/bookings/:id/status  (Admin only)
// Admin confirms or rejects a booking
// ─────────────────────────────────────────────────────────────────
export const updateBookingStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const allowed = ['confirmed', 'cancelled', 'rejected'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    booking.status = status;
    if (notes) booking.notes = notes;

    // If cancelled or rejected — free up the stall
    if (['cancelled', 'rejected'].includes(status)) {
      await Stall.findByIdAndUpdate(booking.stall, {
        status: 'available',
        bookedBy: null,
      });
      booking.payment.status = 'refunded';
    }

    await booking.save();

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// DELETE /api/bookings/:id  (Exhibitor cancels own booking)
// Only allowed if status is pending or confirmed
// ─────────────────────────────────────────────────────────────────
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    if (booking.exhibitor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'This booking cannot be cancelled.',
      });
    }

    booking.status = 'cancelled';
    booking.payment.status = 'refunded';
    await booking.save();

    // Free the stall
    await Stall.findByIdAndUpdate(booking.stall, {
      status: 'available',
      bookedBy: null,
    });

    res.status(200).json({ success: true, message: 'Booking cancelled.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────────
// GET /api/bookings/:id/ticket  (Exhibitor — own booking only)
// Returns QR data + full ticket info for frontend to render
// ─────────────────────────────────────────────────────────────────
export const getTicket = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('stall', 'stallNumber size zone')
      .populate('exhibition', 'title venue startDate endDate')
      .populate('exhibitor', 'name email companyName phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    if (booking.exhibitor._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: 'Ticket is only available for confirmed bookings.',
      });
    }

    res.status(200).json({
      success: true,
      ticket: {
        ticketNumber: booking.ticketNumber,
        qrData: booking.qrData,
          qrImage: booking.qrImage,  
        exhibitor: booking.exhibitor,
        stall: booking.stall,
        exhibition: booking.exhibition,
        payment: booking.payment,
        bookedAt: booking.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};