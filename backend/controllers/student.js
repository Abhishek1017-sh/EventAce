const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Event = require("../schema/event");
const User = require("../schema/user");
const Club = require("../schema/club");
const Payment = require("../schema/payment");

// Get student dashboard data
exports.getDashboard = catchAsync(async (req, res, next) => {
  const studentId = req.user._id;

  // Get registered events count
  const registeredEvents = await Payment.countDocuments({ 
    userId: studentId,
    paymentStatus: "Success" 
  });

  // Get upcoming events
  const upcomingEvents = await Event.find({
    date: { $gte: new Date() }
  })
    .sort({ date: 1 })
    .limit(10)
    .populate('clubId', 'name')
    .select('name date venue description registrationEnd mode participationType');

  // Get my registrations
  const myRegistrations = await Payment.find({
    userId: studentId,
    paymentStatus: "Success"
  })
    .populate({
      path: 'eventId',
      select: 'name date venue mode'
    })
    .sort({ createdAt: -1 })
    .limit(5);

  // Get joined clubs
  const myClubs = await Club.find({
    members: studentId
  })
    .select('name description clubImage memberCount')
    .limit(5);

  // Calculate stats
  const upcomingCount = await Event.countDocuments({
    date: { $gte: new Date() }
  });

  const stats = {
    registeredEvents,
    upcomingEvents: upcomingCount,
    joinedClubs: myClubs.length,
    earnedPoints: registeredEvents * 10 // Simple point system
  };

  res.status(200).json({
    status: 'success',
    stats,
    upcomingEvents,
    myRegistrations: myRegistrations.map(reg => reg.eventId).filter(e => e),
    myClubs,
    recommendations: upcomingEvents.slice(0, 3)
  });
});

// Get student's registered events
exports.getMyEvents = catchAsync(async (req, res, next) => {
  const studentId = req.user._id;

  const myEvents = await Payment.find({
    userId: studentId,
    paymentStatus: "Success"
  })
    .populate({
      path: 'eventId',
      populate: { path: 'clubId', select: 'name' }
    })
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    count: myEvents.length,
    events: myEvents.map(payment => payment.eventId).filter(e => e)
  });
});

// Get student's clubs
exports.getMyClubs = catchAsync(async (req, res, next) => {
  const studentId = req.user._id;

  const myClubs = await Club.find({
    members: studentId
  }).populate('adminId', 'name email');

  res.status(200).json({
    status: 'success',
    count: myClubs.length,
    clubs: myClubs
  });
});

// Register for event
exports.registerForEvent = catchAsync(async (req, res, next) => {
  const { eventId } = req.params;
  const studentId = req.user._id;

  // Check if event exists
  const event = await Event.findById(eventId);
  if (!event) {
    return next(new AppError("Event not found", 404));
  }

  // Check if registration is still open
  if (new Date() > new Date(event.registrationEnd)) {
    return next(new AppError("Registration period has ended", 400));
  }

  // Check if already registered
  const existingPayment = await Payment.findOne({
    userId: studentId,
    eventId: eventId
  });

  if (existingPayment) {
    return next(new AppError("You are already registered for this event", 400));
  }

  // Create payment record (free event)
  const payment = await Payment.create({
    userId: studentId,
    eventId: eventId,
    amount: event.fees || 0,
    paymentStatus: event.fees > 0 ? "Pending" : "Success",
    paymentMethod: event.fees > 0 ? "Pending" : "Free"
  });

  res.status(201).json({
    status: 'success',
    message: 'Successfully registered for event',
    payment
  });
});
