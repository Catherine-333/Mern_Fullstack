export const ALL_FACILITIES = [
  'Free Wi-Fi',
  'Air Conditioning',
  'Charging Points',
  'Drinking Water',
  'Silent Zone',
  'Parking',
  'CCTV',
]

export const TIME_SLOTS = [
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00',
]

export const DURATIONS = [1, 2, 3, 4, 6, 8, 12]

export const DEMO_USERS = [
  {
    _id: 'usr-student-1',
    name: 'Arjun Karthik',
    email: 'student@studyspace.app',
    password: 'User@123',
    role: 'user',
    phone: '+91 98401 22310',
    examGoal: 'UPSC & Civil Services',
    createdAt: '2026-10-12T08:30:00.000Z',
  },
  {
    _id: 'usr-student-2',
    name: 'Priya Dharshini',
    email: 'priya@studyspace.app',
    password: 'User@123',
    role: 'user',
    phone: '+91 98402 45890',
    examGoal: 'GATE Computer Science',
    createdAt: '2026-11-02T10:15:00.000Z',
  },
  {
    _id: 'usr-student-3',
    name: 'Vignesh Kumar',
    email: 'vignesh@studyspace.app',
    password: 'User@123',
    role: 'user',
    phone: '+91 97909 61420',
    examGoal: 'CA Final & Finance',
    createdAt: '2026-11-18T14:40:00.000Z',
  },
  {
    _id: 'usr-admin-1',
    name: 'Kavya Subramanian',
    email: 'admin@studyspace.app',
    password: 'Admin@123',
    role: 'admin',
    phone: '+91 98400 99001',
    examGoal: 'Platform Operations',
    createdAt: '2026-09-01T09:00:00.000Z',
  },
]

export const SEED_SPACES = [
  {
    _id: 'sp-1',
    name: 'Athenaeum Silent Library',
    area: 'Anna Nagar',
    city: 'Chennai',
    address: '2nd Avenue, Block AB-42, Anna Nagar West, Chennai 600040',
    distance: 1.2,
    latitude: 13.0850,
    longitude: 80.2101,
    category: 'Silent Library',
    images: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Silent Zone', 'Parking', 'CCTV'],
    totalSeats: 24,
    availableSeats: 16,
    pricePerHour: 45,
    pricePerDay: 280,
    pricePerMonth: 2800,
    rating: 4.9,
    reviewCount: 142,
    openingHours: '06:00 AM – 11:00 PM',
    description:
      'A whisper-quiet flagship reading hall engineered for deep focus. Features ergonomic high-back chairs, individual desk partitions, dimmable warm task lamps, fiber Wi-Fi, and acoustic wall panels ideal for UPSC, NEET, JEE, and software engineers.',
  },
  {
    _id: 'sp-2',
    name: 'FocusPod Co-Study Hub',
    area: 'T. Nagar',
    city: 'Chennai',
    address: 'No. 18, North Usman Road, Near Panagal Park, T. Nagar, Chennai 600017',
    distance: 2.8,
    latitude: 13.0418,
    longitude: 80.2341,
    category: 'Co-Working Study',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'CCTV'],
    totalSeats: 20,
    availableSeats: 13,
    pricePerHour: 60,
    pricePerDay: 360,
    pricePerMonth: 3900,
    rating: 4.7,
    reviewCount: 98,
    openingHours: '07:00 AM – 10:30 PM',
    description:
      'A modern co-working study lounge with spacious oak desks, dual-band gigabit Wi-Fi, breakout booths for quick revision discussions, and complimentary RO water. Great for coding sprints, group case prep, and online classes.',
  },
  {
    _id: 'sp-3',
    name: 'Scholar Sanctuary Reading Hall',
    area: 'Adyar',
    city: 'Chennai',
    address: '1st Main Road, Gandhi Nagar, Adyar, Chennai 600020',
    distance: 4.1,
    latitude: 13.0067,
    longitude: 80.2573,
    category: 'Reading Hall',
    images: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Silent Zone', 'Parking'],
    totalSeats: 28,
    availableSeats: 19,
    pricePerHour: 35,
    pricePerDay: 220,
    pricePerMonth: 2200,
    rating: 4.8,
    reviewCount: 116,
    openingHours: '05:30 AM – 10:00 PM',
    description:
      'Surrounded by calm greenery in Gandhi Nagar, Scholar Sanctuary combines sunlight-filled reading rooms with strict pin-drop silence zones. Budget-friendly monthly lockers and dedicated exam-prep rows keep you consistent every day.',
  },
  {
    _id: 'sp-4',
    name: 'Vertex Night Owls Study Loft',
    area: 'Velachery',
    city: 'Chennai',
    address: '45, 100 Feet Bypass Road, Vijayanagar, Velachery, Chennai 600042',
    distance: 5.4,
    latitude: 12.9784,
    longitude: 80.2209,
    category: '24/7 Study Room',
    images: [
      'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Silent Zone', 'Parking', 'CCTV'],
    totalSeats: 24,
    availableSeats: 10,
    pricePerHour: 55,
    pricePerDay: 340,
    pricePerMonth: 3500,
    rating: 4.8,
    reviewCount: 84,
    openingHours: 'Open 24 Hours',
    description:
      'Built for late-night learners and working professionals preparing for competitive exams. Biometric access, round-the-clock CCTV monitoring, backup power, ergonomic cubicles, and calm blue-light-friendly night illumination.',
  },
  {
    _id: 'sp-5',
    name: 'Horizon Academic Commons',
    area: 'Nungambakkam',
    city: 'Chennai',
    address: 'Khader Nawaz Khan Road, Lane 3, Nungambakkam, Chennai 600006',
    distance: 2.1,
    latitude: 13.0604,
    longitude: 80.2496,
    category: 'Premium Library',
    images: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Silent Zone', 'CCTV'],
    totalSeats: 20,
    availableSeats: 7,
    pricePerHour: 75,
    pricePerDay: 450,
    pricePerMonth: 4600,
    rating: 4.9,
    reviewCount: 165,
    openingHours: '07:00 AM – 11:00 PM',
    description:
      'A boutique academic retreat with curated reference shelves, ultra-wide study desks, soundproof Zoom pods, and complimentary herbal tea. Perfect for thesis writing, CA finals, MBA case studies, and remote interviews.',
  },
  {
    _id: 'sp-6',
    name: 'Marina Breeze Study Desk',
    area: 'Mylapore',
    city: 'Chennai',
    address: 'Luz Church Road, Near Kapaleeshwarar Tank, Mylapore, Chennai 600004',
    distance: 3.6,
    latitude: 13.0339,
    longitude: 80.2699,
    category: 'Reading Hall',
    images: [
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Charging Points', 'Drinking Water', 'Silent Zone', 'Parking'],
    totalSeats: 16,
    availableSeats: 12,
    pricePerHour: 30,
    pricePerDay: 180,
    pricePerMonth: 1900,
    rating: 4.6,
    reviewCount: 64,
    openingHours: '06:00 AM – 09:30 PM',
    description:
      'A heritage-inspired peaceful study hall offering affordable seating, generous desk space for physical books and notes, cool cross-ventilation, and a distraction-free student community right in the heart of Mylapore.',
  },
  {
    _id: 'sp-7',
    name: 'TechPark Focus Studio',
    area: 'Guindy',
    city: 'Chennai',
    address: 'SIDCO Industrial Estate Road, Near Metro, Guindy, Chennai 600032',
    distance: 4.9,
    latitude: 13.0085,
    longitude: 80.2125,
    category: 'Co-Working Study',
    images: [
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Parking', 'CCTV'],
    totalSeats: 24,
    availableSeats: 15,
    pricePerHour: 50,
    pricePerDay: 310,
    pricePerMonth: 3200,
    rating: 4.7,
    reviewCount: 73,
    openingHours: '07:00 AM – 10:00 PM',
    description:
      'Steps away from Guindy Metro Station, TechPark Focus Studio is built for engineering students, bootcamp learners, and developers. Features dual-outlet power strips, whiteboard bays, and blazing-fast internet.',
  },
  {
    _id: 'sp-8',
    name: 'Zenith Calm Study Centre',
    area: 'Porur',
    city: 'Chennai',
    address: 'Mount Poonamallee High Road, DLF IT Park Gate 2, Porur, Chennai 600116',
    distance: 6.7,
    latitude: 13.0358,
    longitude: 80.1582,
    category: 'Silent Library',
    images: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85',
    ],
    facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Drinking Water', 'Silent Zone', 'Parking', 'CCTV'],
    totalSeats: 20,
    availableSeats: 0,
    pricePerHour: 40,
    pricePerDay: 240,
    pricePerMonth: 2500,
    rating: 4.6,
    reviewCount: 51,
    openingHours: '06:00 AM – 10:30 PM',
    description:
      'Clean, structured study hall near Porur IT corridor with strict phone-silent policy, individual locker slots, and spacious reading desks. Currently waitlisted during evening peak hours—book early morning slots!',
  },
]

const todayISO = new Date().toISOString().slice(0, 10)
const tomorrowDate = new Date()
tomorrowDate.setDate(tomorrowDate.getDate() + 1)
const tomorrowISO = tomorrowDate.toISOString().slice(0, 10)

const yesterdayDate = new Date()
yesterdayDate.setDate(yesterdayDate.getDate() - 2)
const yesterdayISO = yesterdayDate.toISOString().slice(0, 10)

export const SEED_BOOKINGS = [
  {
    _id: 'SS-BK-1041',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-1',
    studySpaceName: 'Athenaeum Silent Library',
    studySpaceArea: 'Anna Nagar',
    studySpaceImage: SEED_SPACES[0].images[0],
    seatNumber: 'A3',
    bookingDate: tomorrowISO,
    startTime: '09:00',
    duration: 4,
    pricePerHour: 45,
    totalAmount: 180,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: '2026-12-27T11:10:00.000Z',
  },
  {
    _id: 'SS-BK-1042',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-5',
    studySpaceName: 'Horizon Academic Commons',
    studySpaceArea: 'Nungambakkam',
    studySpaceImage: SEED_SPACES[4].images[0],
    seatNumber: 'B2',
    bookingDate: todayISO,
    startTime: '14:00',
    duration: 3,
    pricePerHour: 75,
    totalAmount: 225,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    bookingStatus: 'Pending',
    createdAt: '2026-12-28T07:45:00.000Z',
  },
  {
    _id: 'SS-BK-1038',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-3',
    studySpaceName: 'Scholar Sanctuary Reading Hall',
    studySpaceArea: 'Adyar',
    studySpaceImage: SEED_SPACES[2].images[0],
    seatNumber: 'C1',
    bookingDate: yesterdayISO,
    startTime: '07:00',
    duration: 6,
    pricePerHour: 35,
    totalAmount: 210,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    bookingStatus: 'Completed',
    createdAt: '2026-12-25T18:20:00.000Z',
  },
  {
    _id: 'SS-BK-1035',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-2',
    studySpaceName: 'FocusPod Co-Study Hub',
    studySpaceArea: 'T. Nagar',
    studySpaceImage: SEED_SPACES[1].images[0],
    seatNumber: 'A5',
    bookingDate: yesterdayISO,
    startTime: '16:00',
    duration: 2,
    pricePerHour: 60,
    totalAmount: 120,
    paymentMethod: 'Debit Card',
    paymentStatus: 'Refunded',
    bookingStatus: 'Cancelled',
    createdAt: '2026-12-24T09:15:00.000Z',
  },
  {
    _id: 'SS-BK-1043',
    userId: 'usr-student-2',
    userName: 'Priya Dharshini',
    studySpaceId: 'sp-1',
    studySpaceName: 'Athenaeum Silent Library',
    studySpaceArea: 'Anna Nagar',
    studySpaceImage: SEED_SPACES[0].images[0],
    seatNumber: 'A1',
    bookingDate: tomorrowISO,
    startTime: '09:00',
    duration: 4,
    pricePerHour: 45,
    totalAmount: 180,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: '2026-12-27T14:00:00.000Z',
  },
  {
    _id: 'SS-BK-1044',
    userId: 'usr-student-3',
    userName: 'Vignesh Kumar',
    studySpaceId: 'sp-4',
    studySpaceName: 'Vertex Night Owls Study Loft',
    studySpaceArea: 'Velachery',
    studySpaceImage: SEED_SPACES[3].images[0],
    seatNumber: 'D4',
    bookingDate: todayISO,
    startTime: '19:00',
    duration: 4,
    pricePerHour: 55,
    totalAmount: 220,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: '2026-12-28T06:00:00.000Z',
  },
]

export const SEED_REVIEWS = [
  {
    _id: 'rev-1',
    userId: 'usr-student-2',
    userName: 'Priya Dharshini',
    studySpaceId: 'sp-1',
    rating: 5,
    comment: 'Pin-drop silence and comfortable chairs. I cleared 6 hours of GATE revision here effortlessly without a single distraction!',
    createdAt: '2026-12-19T12:00:00.000Z',
  },
  {
    _id: 'rev-2',
    userId: 'usr-student-3',
    userName: 'Vignesh Kumar',
    studySpaceId: 'sp-1',
    rating: 5,
    comment: 'Individual charging sockets and warm desk lamps make late evening study super pleasant. Worth every rupee.',
    createdAt: '2026-12-22T17:30:00.000Z',
  },
  {
    _id: 'rev-3',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-2',
    rating: 5,
    comment: 'Fast Wi-Fi and clean modern desks. Perfect when I need to join live lectures and code right after.',
    createdAt: '2026-12-15T10:20:00.000Z',
  },
  {
    _id: 'rev-4',
    userId: 'usr-student-2',
    userName: 'Priya Dharshini',
    studySpaceId: 'sp-3',
    rating: 4,
    comment: 'Very peaceful atmosphere and affordable monthly rates. Gets slightly busy near exam week so book ahead.',
    createdAt: '2026-12-10T15:15:00.000Z',
  },
  {
    _id: 'rev-5',
    userId: 'usr-student-3',
    userName: 'Vignesh Kumar',
    studySpaceId: 'sp-4',
    rating: 5,
    comment: 'Life-saver for night learners! My home is too noisy to study, and Vertex keeps me safe and laser-focused past midnight.',
    createdAt: '2026-12-20T23:00:00.000Z',
  },
  {
    _id: 'rev-6',
    userId: 'usr-student-1',
    userName: 'Arjun Karthik',
    studySpaceId: 'sp-5',
    rating: 5,
    comment: 'Premium calm vibe, great AC, and zero crowding. Definitely my go-to spot for full mock exams.',
    createdAt: '2026-12-18T09:40:00.000Z',
  },
]

export const SEED_STUDY_PLANS = [
  {
    _id: 'plan-1',
    userId: 'usr-student-1',
    title: 'Indian Polity — Fundamental Rights Notes',
    subject: 'Polity',
    date: todayISO,
    startTime: '07:00',
    endTime: '09:00',
    mode: 'Deep Focus (50/10)',
    spaceName: 'Athenaeum Silent Library',
    priority: 'High',
    completed: true,
  },
  {
    _id: 'plan-2',
    userId: 'usr-student-1',
    title: 'Quantitative Aptitude Mock Test #4',
    subject: 'Aptitude',
    date: todayISO,
    startTime: '10:00',
    endTime: '12:00',
    mode: 'Timed Exam Simulation',
    spaceName: 'Athenaeum Silent Library',
    priority: 'High',
    completed: false,
  },
  {
    _id: 'plan-3',
    userId: 'usr-student-1',
    title: 'Current Affairs Digest & Flashcards',
    subject: 'Current Affairs',
    date: todayISO,
    startTime: '14:30',
    endTime: '16:00',
    mode: 'Pomodoro (25/5)',
    spaceName: 'Horizon Academic Commons',
    priority: 'Medium',
    completed: false,
  },
  {
    _id: 'plan-4',
    userId: 'usr-student-1',
    title: 'Evening Active Recall & Error Log Review',
    subject: 'Revision',
    date: tomorrowISO,
    startTime: '18:00',
    endTime: '19:30',
    mode: 'Light Revision',
    spaceName: 'Home / Quiet Desk',
    priority: 'Low',
    completed: false,
  },
]

// Helper: Generate seat grid labels e.g. A1..A6, B1..B6, ...
export function generateSeatLabels(totalSeats = 24) {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const seatsPerRow = 6
  const labels = []
  for (let i = 0; i < totalSeats; i++) {
    const row = rows[Math.floor(i / seatsPerRow)] || `R${Math.floor(i / seatsPerRow) + 1}`
    const col = (i % seatsPerRow) + 1
    labels.push(`${row}${col}`)
  }
  return labels
}

// Helper: Parse "HH:MM" into minutes
export function timeToMinutes(timeStr) {
  const [h, m] = String(timeStr || '09:00').split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export function formatEndTime(startTime, durationHours) {
  const endMins = timeToMinutes(startTime) + Number(durationHours) * 60
  const hh = String(Math.floor(endMins / 60) % 24).padStart(2, '0')
  const mm = String(endMins % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

// Helper: Check if two time slots on the same date overlap
export function isSlotOverlapping(startA, durationA, startB, durationB) {
  const a0 = timeToMinutes(startA)
  const a1 = a0 + Number(durationA) * 60
  const b0 = timeToMinutes(startB)
  const b1 = b0 + Number(durationB) * 60
  return a0 < b1 && b0 < a1
}

export function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
