# Quick Start Guide: Creating Events with New Features

## For Event Organizers (Club Admins)

### Step 1: Create Event with Schedule

When creating an event, you can now add a detailed schedule:

```javascript
// Example API request
POST /event

{
  "title": "Tech Fest 2026",
  "description": "Annual technology festival",
  "eventType": "Conference",
  "date": "2026-03-15T09:00:00Z",
  
  // NEW: Add schedule
  "schedule": [
    {
      "time": "09:00 AM",
      "title": "Registration & Breakfast",
      "description": "Check-in at the main entrance, collect your kit"
    },
    {
      "time": "10:00 AM",
      "title": "Opening Keynote",
      "description": "Industry expert talk on emerging technologies"
    },
    {
      "time": "11:30 AM",
      "title": "Technical Workshop 1",
      "description": "Hands-on session on Cloud Computing"
    },
    {
      "time": "01:00 PM",
      "title": "Lunch Break",
      "description": "Networking lunch at the cafeteria"
    },
    {
      "time": "02:00 PM",
      "title": "Panel Discussion",
      "description": "Future of AI and Machine Learning"
    },
    {
      "time": "04:00 PM",
      "title": "Closing Ceremony",
      "description": "Awards and certificates distribution"
    }
  ]
}
```

### Step 2: Add Venue Details

```javascript
{
  // ... other event fields
  
  "venue": "University Auditorium",  // Simple text (legacy)
  
  // NEW: Detailed venue information
  "venueDetails": {
    "address": "123 University Road, Tech Campus",
    "building": "Engineering Block A",
    "room": "Main Auditorium - Hall 301",
    "coordinates": {
      "latitude": 28.6139,
      "longitude": 77.2090
    }
  },
  
  "mode": "offline"  // or "online" or "hybrid"
}
```

**For Online Events:**
```javascript
{
  "mode": "online",
  "website": "https://meet.google.com/xyz-abc-def"
  // VenueInfo component will show a "Join Online Event" button
}
```

### Step 3: Add Coordinators

```javascript
{
  // ... other event fields
  
  // NEW: Multiple coordinators with contact info
  "coordinators": [
    {
      "name": "Dr. Sarah Johnson",
      "role": "Faculty Coordinator",
      "email": "sarah.johnson@university.edu",
      "phone": "+91 98765 43210"
    },
    {
      "name": "Rahul Sharma",
      "role": "Student Coordinator",
      "email": "rahul.sharma@student.university.edu",
      "phone": "+91 98765 43211"
    },
    {
      "name": "Priya Patel",
      "role": "Technical Lead",
      "email": "priya.patel@student.university.edu",
      "phone": "+91 98765 43212"
    }
  ],
  
  // Legacy fields (still supported)
  "contactEmail": "techfest@university.edu",
  "contactPhone": "+91 98765 00000",
  "hideContact": false
}
```

### Step 4: Define Rules & Eligibility

```javascript
{
  // ... other event fields
  
  "eligibility": "Open to all undergraduate and postgraduate students with valid student ID",
  
  "rules": `1. All participants must register before the deadline
2. Carry a valid student ID card for verification
3. Laptops are mandatory for workshop sessions
4. Mobile phones must be on silent during sessions
5. Outside food and beverages are not allowed in the auditorium
6. Follow the code of conduct at all times
7. Certificates will be provided only to participants with 80% attendance`,
  
  "participationType": "Individual",  // or "Team"
  "registrationLimit": 500,
  "registrationEnd": "2026-03-10T23:59:59Z",
  
  "skillsToBeAssessed": "Technical knowledge, problem-solving, communication skills"
}
```

### Step 5: Set Registration & Pricing

```javascript
{
  // ... other event fields
  
  "registrationFee": 500,  // in INR (0 for free events)
  "prizePool": 100000,     // in INR
  
  "registrationStart": "2026-02-01T00:00:00Z",
  "registrationEnd": "2026-03-10T23:59:59Z"
}
```

---

## For Students: Viewing Events

### Navigate Event Details

1. Go to Events page
2. Click on any event card
3. You'll see a tabbed interface:

**Tab 1: Overview**
- Event description
- Date, venue, mode
- Eligibility criteria
- Rules and guidelines
- Contact information

**Tab 2: Schedule**
- Hour-by-hour timeline
- Live countdown to registration deadline
- Visual timeline with icons

**Tab 3: Venue**
- Full address with building/room
- Embedded Google Map
- "Get Directions" button
- For online events: "Join Event" button

**Tab 4: Rules**
- Eligibility requirements
- Numbered list of rules
- Team size requirements
- Skills being assessed
- Prize pool information

**Tab 5: Coordinators**
- Contact cards for each coordinator
- Name, role, photo
- Clickable email (opens mail client)
- Clickable phone (initiates call on mobile)

**Tab 6: Feedback**
- View existing feedback
- Submit your own (after event)

### Register for Event

1. Click "Register Now" button
2. For paid events:
   - Razorpay payment window opens
   - Complete payment
   - Automatic registration on success
3. For free events:
   - Instant registration
   - Confirmation message

---

## Sample Event Object (Complete)

```json
{
  "title": "HackTheVerse 2026",
  "description": "24-hour hackathon to build innovative solutions",
  "details": "<p>Build amazing projects and win exciting prizes!</p>",
  "eventType": "Hackathon",
  "date": "2026-04-20T10:00:00Z",
  "venue": "Innovation Center",
  "mode": "offline",
  "visibility": "public",
  
  "categories": ["Technology", "Innovation", "Coding"],
  "skillsToBeAssessed": "Problem-solving, coding, teamwork, presentation",
  "website": "https://hacktheverse.university.edu",
  "festival": "Tech Week 2026",
  
  "participationType": "Team",
  "teamMin": 2,
  "teamMax": 4,
  "registrationStart": "2026-03-01T00:00:00Z",
  "registrationEnd": "2026-04-15T23:59:59Z",
  "registrationLimit": 200,
  
  "prizePool": 150000,
  "registrationFee": 1000,
  "eligibility": "Open to all college students across India",
  
  "rules": "1. Teams must have 2-4 members\n2. Bring your own laptop\n3. No external mentorship allowed\n4. Code must be written during the event\n5. Plagiarism will lead to disqualification",
  
  "contactEmail": "hacktheverse@university.edu",
  "contactPhone": "+91 98765 00000",
  
  "schedule": [
    {
      "time": "10:00 AM",
      "title": "Registration Opens",
      "description": "Check-in and collect your hacker kit"
    },
    {
      "time": "11:00 AM",
      "title": "Opening Ceremony",
      "description": "Problem statements revealed"
    },
    {
      "time": "12:00 PM",
      "title": "Hacking Begins",
      "description": "Start building your solution"
    },
    {
      "time": "08:00 PM",
      "title": "Dinner & Networking",
      "description": "Take a break, meet other hackers"
    },
    {
      "time": "12:00 AM",
      "title": "Midnight Surprise",
      "description": "Special activity and refreshments"
    },
    {
      "time": "10:00 AM (Day 2)",
      "title": "Submissions Close",
      "description": "Final code push deadline"
    },
    {
      "time": "11:00 AM (Day 2)",
      "title": "Presentations",
      "description": "Pitch your solution to judges"
    },
    {
      "time": "03:00 PM (Day 2)",
      "title": "Award Ceremony",
      "description": "Winner announcement and prizes"
    }
  ],
  
  "venueDetails": {
    "address": "Innovation Center, University Tech Park, Sector 62",
    "building": "Innovation Hub - Block C",
    "room": "Main Arena, 3rd Floor",
    "coordinates": {
      "latitude": 28.6139,
      "longitude": 77.2090
    }
  },
  
  "coordinators": [
    {
      "name": "Prof. Amit Sharma",
      "role": "Faculty Coordinator",
      "email": "amit.sharma@university.edu",
      "phone": "+91 98765 11111"
    },
    {
      "name": "Sneha Reddy",
      "role": "Student Lead",
      "email": "sneha.reddy@student.university.edu",
      "phone": "+91 98765 22222"
    },
    {
      "name": "Karthik Iyer",
      "role": "Technical Coordinator",
      "email": "karthik.iyer@student.university.edu",
      "phone": "+91 98765 33333"
    }
  ],
  
  "club": "60c72b2f5f1b2c001f8e4c3a",
  "createdBy": "60c72b2f5f1b2c001f8e4c3b",
  "logo": "data:image/png;base64,..."
}
```

---

## Testing Your Event

### Checklist

- [ ] Event appears in events list
- [ ] Schedule tab shows all timeline items
- [ ] Countdown timer works correctly
- [ ] Map loads properly in Venue tab
- [ ] All coordinator emails are clickable
- [ ] All coordinator phones are clickable
- [ ] Rules are displayed clearly
- [ ] Registration button works
- [ ] Payment flow completes (for paid events)
- [ ] Responsive on mobile devices
- [ ] Dark mode displays correctly

---

## Tips for Best Results

### Schedule
- Add at least 4-5 schedule items
- Use 12-hour format for times (e.g., "10:00 AM")
- Keep descriptions concise (1-2 lines)

### Venue
- Provide complete address
- Include building name and room number
- Test map embed before saving

### Coordinators
- Add 2-3 coordinators minimum
- Verify email addresses work
- Verify phone numbers are correct
- Add role/title for context

### Rules
- Use numbered list format
- Keep rules clear and concise
- Mention prohibited items explicitly
- Include eligibility criteria

### Payment
- Test with Razorpay test mode first
- Set appropriate registration fee
- Consider offering early bird discounts (manually)

---

## Troubleshooting

**Problem**: Map not loading  
**Solution**: Check if `venueDetails.address` is properly formatted

**Problem**: Countdown not working  
**Solution**: Ensure `registrationEnd` is a valid ISO date string

**Problem**: Coordinators not showing  
**Solution**: Verify `coordinators` array has at least one entry with name, email

**Problem**: Payment failing  
**Solution**: Check Razorpay keys in `.env` file

---

Need help? Contact: support@glubs.com
