import Exhibition from '../models/Exhibition.js';
import Stall from '../models/Stall.js';

// ─── EXHIBITION CRUD ───────────────────────────────────────────

// POST /api/exhibitions  (Admin)
export const createExhibition = async (req, res) => {
  try {
    const { title, description, venue, startDate, endDate, banner } = req.body;

    const exhibition = await Exhibition.create({
      title,
      description,
      venue,
      startDate,
      endDate,
      banner,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, exhibition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/exhibitions  (Public - only published/ongoing)
export const getExhibitions = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {};

    // Visitors and exhibitors see only active ones
    // Admin can pass ?status=draft to see all
    if (req.user?.role === 'admin' && status) {
      filter.status = status;
    } else if (req.user?.role === 'admin') {
      // admin sees all
    } else {
      filter.status = { $in: ['published', 'ongoing'] };
    }

    const exhibitions = await Exhibition.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: exhibitions.length, exhibitions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/exhibitions/:id  (Public)
export const getExhibitionById = async (req, res) => {
  try {
    const exhibition = await Exhibition.findById(req.params.id).populate(
      'createdBy',
      'name email'
    );

    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    res.status(200).json({ success: true, exhibition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/exhibitions/:id  (Admin)
export const updateExhibition = async (req, res) => {
  try {
    const exhibition = await Exhibition.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    res.status(200).json({ success: true, exhibition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/exhibitions/:id  (Admin)
export const deleteExhibition = async (req, res) => {
  try {
    const exhibition = await Exhibition.findById(req.params.id);

    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    // Delete all stalls under this exhibition too
    await Stall.deleteMany({ exhibition: req.params.id });
    await exhibition.deleteOne();

    res.status(200).json({ success: true, message: 'Exhibition and its stalls deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/exhibitions/:id/status  (Admin)
export const updateExhibitionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['draft', 'published', 'ongoing', 'completed', 'cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const exhibition = await Exhibition.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    res.status(200).json({ success: true, exhibition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─── STALL CRUD ────────────────────────────────────────────────

// POST /api/exhibitions/:id/stalls  (Admin)
export const createStall = async (req, res) => {
  try {
    const exhibition = await Exhibition.findById(req.params.id);
    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    const { stallNumber, size, price, zone, gridRow, gridCol, description } = req.body;

    const stall = await Stall.create({
      exhibition: req.params.id,
      stallNumber,
      size,
      price,
      zone,
      gridRow,
      gridCol,
      description,
    });

    res.status(201).json({ success: true, stall });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Stall number "${req.body.stallNumber}" already exists in this exhibition.`,
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/exhibitions/:id/stalls/bulk  (Admin — add multiple stalls at once)
export const createBulkStalls = async (req, res) => {
  try {
    const exhibition = await Exhibition.findById(req.params.id);
    if (!exhibition) {
      return res.status(404).json({ success: false, message: 'Exhibition not found.' });
    }

    const { stalls } = req.body; // array of stall objects

    if (!Array.isArray(stalls) || stalls.length === 0) {
      return res.status(400).json({ success: false, message: 'Stalls array is required.' });
    }

    const stallsWithExhibition = stalls.map((s) => ({
      ...s,
      exhibition: req.params.id,
    }));

    const created = await Stall.insertMany(stallsWithExhibition, { ordered: false });

    res.status(201).json({ success: true, count: created.length, stalls: created });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/exhibitions/:id/stalls  (Public)
export const getStallsByExhibition = async (req, res) => {
  try {
    const { status, size, zone } = req.query;

    const filter = { exhibition: req.params.id };
    if (status) filter.status = status;
    if (size) filter.size = size;
    if (zone) filter.zone = zone;

    const stalls = await Stall.find(filter)
      .populate('bookedBy', 'name companyName')
      .sort({ stallNumber: 1 });

    res.status(200).json({ success: true, count: stalls.length, stalls });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/stalls/:id  (Public)
export const getStallById = async (req, res) => {
  try {
    const stall = await Stall.findById(req.params.id)
      .populate('exhibition', 'title venue startDate endDate status')
      .populate('bookedBy', 'name companyName');

    if (!stall) {
      return res.status(404).json({ success: false, message: 'Stall not found.' });
    }

    res.status(200).json({ success: true, stall });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/stalls/:id  (Admin)
export const updateStall = async (req, res) => {
  try {
    const stall = await Stall.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!stall) {
      return res.status(404).json({ success: false, message: 'Stall not found.' });
    }

    res.status(200).json({ success: true, stall });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/stalls/:id  (Admin)
export const deleteStall = async (req, res) => {
  try {
    const stall = await Stall.findById(req.params.id);

    if (!stall) {
      return res.status(404).json({ success: false, message: 'Stall not found.' });
    }

    if (stall.status === 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete a booked stall. Cancel the booking first.',
      });
    }

    await stall.deleteOne();
    res.status(200).json({ success: true, message: 'Stall deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/stalls/:id/status  (Admin)
export const updateStallStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['available', 'booked', 'reserved', 'unavailable'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const stall = await Stall.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!stall) {
      return res.status(404).json({ success: false, message: 'Stall not found.' });
    }

    res.status(200).json({ success: true, stall });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};