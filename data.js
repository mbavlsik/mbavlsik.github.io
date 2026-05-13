const restaurants = [
  {
    id: 'r1',
    name: 'Sunrise Bistro',
    description: 'A bright, cozy spot for brunch and dinner with local ingredients.',
    deposit: 20,
    times: ['10:00 AM', '11:30 AM', '1:00 PM', '5:30 PM', '7:00 PM']
  },
  {
    id: 'r2',
    name: 'Harbor Grill',
    description: 'Seafood favorites with harbor views and a relaxed atmosphere.',
    deposit: 15,
    times: ['12:00 PM', '2:00 PM', '4:30 PM', '6:00 PM', '8:00 PM']
  },
  {
    id: 'r3',
    name: 'Mountain Table',
    description: 'Rustic comfort food in a warm dining room with mountain-inspired flavors.',
    deposit: 18,
    times: ['11:00 AM', '1:30 PM', '3:30 PM', '6:30 PM', '8:30 PM']
  }
];

const sampleReservations = [
  { id: 'R-101', restaurantId: 'r1', timeSlot: '10:00 AM', partySize: 2, bidAmount: 22.50 },
  { id: 'R-102', restaurantId: 'r1', timeSlot: '1:00 PM', partySize: 4, bidAmount: 40.00 },
  { id: 'R-103', restaurantId: 'r2', timeSlot: '6:00 PM', partySize: 3, bidAmount: 35.00 },
  { id: 'R-104', restaurantId: 'r2', timeSlot: '8:00 PM', partySize: 2, bidAmount: 30.00 },
  { id: 'R-105', restaurantId: 'r3', timeSlot: '3:30 PM', partySize: 5, bidAmount: 45.00 }
];
