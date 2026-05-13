const restaurants = [
  {
    id: 'r1',
    name: 'Sunrise Bistro',
    description: 'A bright, cozy spot for brunch and dinner with local ingredients.',
    deposit: 20,
    image: 'images/sunrise_bistro.png',
    slots: [
      { date: '2026-05-15', time: '10:00 AM' },
      { date: '2026-05-15', time: '11:30 AM' },
      { date: '2026-05-16', time: '1:00 PM' },
      { date: '2026-05-16', time: '5:30 PM' },
      { date: '2026-05-17', time: '7:00 PM' }
    ]
  },
  {
    id: 'r2',
    name: 'Harbor Grill',
    description: 'Seafood favorites with harbor views and a relaxed atmosphere.',
    deposit: 15,
    image: 'images/harbor_grill.png',
    slots: [
      { date: '2026-05-15', time: '12:00 PM' },
      { date: '2026-05-15', time: '2:00 PM' },
      { date: '2026-05-16', time: '4:30 PM' },
      { date: '2026-05-16', time: '6:00 PM' },
      { date: '2026-05-17', time: '8:00 PM' }
    ]
  },
  {
    id: 'r3',
    name: 'Mountain Table',
    description: 'Rustic comfort food in a warm dining room with mountain-inspired flavors.',
    deposit: 18,
    image: 'images/mountain_table.png',
    slots: [
      { date: '2026-05-15', time: '11:00 AM' },
      { date: '2026-05-15', time: '1:30 PM' },
      { date: '2026-05-16', time: '3:30 PM' },
      { date: '2026-05-16', time: '6:30 PM' },
      { date: '2026-05-17', time: '8:30 PM' }
    ]
  }
];

const sampleReservations = [
  { id: 'R-101', restaurantId: 'r1', date: '2026-05-15', time: '10:00 AM', partySize: 2, depositAmount: 22.50 },
  { id: 'R-102', restaurantId: 'r1', date: '2026-05-16', time: '1:00 PM', partySize: 4, depositAmount: 40.00 },
  { id: 'R-103', restaurantId: 'r2', date: '2026-05-16', time: '6:00 PM', partySize: 3, depositAmount: 35.00 },
  { id: 'R-104', restaurantId: 'r2', date: '2026-05-17', time: '8:00 PM', partySize: 2, depositAmount: 30.00 },
  { id: 'R-105', restaurantId: 'r3', date: '2026-05-16', time: '3:30 PM', partySize: 5, depositAmount: 45.00 }
];
