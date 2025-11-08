// src/lib/data.ts

export const user = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
  points: 1250,
  stats: {
    points: { value: 1250, change: 20.1 },
    scanned: { value: 23, change: 180.1 },
    generated: { value: 12, change: 19 },
    totalScans: { value: 573, change: 201, changeType: 'hour' },
  },
};

export const pointHistory = [
  { id: 1, type: 'earned', description: 'Scan: Coffee Shop Promo', points: 10, date: '2024-07-29' },
  { id: 2, type: 'earned', description: 'Generate: My Website QR', points: 5, date: '2024-07-29' },
  { id: 3, type: 'earned', description: 'Scan: Friend\'s Event', points: 15, date: '2024-07-28' },
  { id: 4, type: 'redeemed', description: 'Redeem: 10% Discount', points: -50, date: '2024-07-27' },
  { id: 5, type: 'earned', description: 'Scan: Park Scavenger Hunt', points: 25, date: '2024-07-26' },
  { id: 6, type: 'earned', description: 'Daily Login Bonus', points: 2, date: '2024-07-25' },
  { id: 7, type: 'redeemed', description: 'Redeem: Free Drink', points: -100, date: '2024-07-24' },
];

export const userQRCodes = [
  {
    id: 'my-website-qr',
    name: 'My Personal Website',
    url: 'https://example.com',
    scans: 152,
    uniqueUsers: 89,
    createdAt: '2024-07-20',
    qrImageUrl: 'https://picsum.photos/seed/qr-1/200/200',
    passwordProtected: false,
  },
  {
    id: 'product-launch-promo',
    name: 'Product Launch Promo',
    url: 'https://product.example.com',
    scans: 320,
    uniqueUsers: 250,
    createdAt: '2024-07-15',
    qrImageUrl: 'https://picsum.photos/seed/qr-2/200/200',
    passwordProtected: true,
  },
  {
    id: 'event-ticket-qr',
    name: 'Music Festival Ticket',
    url: 'https://tickets.example.com',
    scans: 101,
    uniqueUsers: 100,
    createdAt: '2024-06-28',
    qrImageUrl: 'https://picsum.photos/seed/qr-3/200/200',
    passwordProtected: false,
  },
];
