// Seed script menggunakan better-sqlite3 langsung (tanpa Prisma Client)
// untuk menghindari masalah kompatibilitas TypeScript runtime

const Database = require('better-sqlite3');
const path = require('path');
const { randomUUID } = require('crypto');

const db = new Database(path.join('prisma', 'dev.db'));

const villasData = [
  { id: "1", name: "Luxury Ocean View Villa", type: "Villa", location: "Bali, Indonesia", priceNumeric: 3500000, image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 3, baths: 2, sqft: 2500, rating: 4.9, reviews: 128 },
  { id: "2", name: "Modern Minimalist Hotel", type: "Hotel", location: "Jakarta, Indonesia", priceNumeric: 1200000, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 1, baths: 1, sqft: 450, rating: 4.7, reviews: 342 },
  { id: "3", name: "Tropical Jungle Resort", type: "Resort", location: "Ubud, Bali", priceNumeric: 2800000, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 2, baths: 2, sqft: 1800, rating: 4.8, reviews: 215 },
  { id: "4", name: "Skyview Penthouse Apartment", type: "Apartemen", location: "Surabaya, Indonesia", priceNumeric: 1800000, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 2, baths: 2, sqft: 1200, rating: 4.6, reviews: 89 },
  { id: "5", name: "Beachfront Paradise Villa", type: "Villa", location: "Lombok, Indonesia", priceNumeric: 4200000, image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 4, baths: 3, sqft: 3200, rating: 5.0, reviews: 64 },
  { id: "6", name: "Boutique Heritage Hotel", type: "Hotel", location: "Yogyakarta, Indonesia", priceNumeric: 950000, image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 1, baths: 1, sqft: 400, rating: 4.8, reviews: 412 },
  { id: "7", name: "Eco Glamping Resort", type: "Resort", location: "Bandung, Indonesia", priceNumeric: 1500000, image: "https://images.unsplash.com/photo-1526880792616-4217886b9dc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 1, baths: 1, sqft: 350, rating: 4.7, reviews: 156 },
  { id: "8", name: "Exclusive Suite Apartment", type: "Apartemen", location: "Jakarta, Indonesia", priceNumeric: 2100000, image: "https://images.unsplash.com/photo-1502672260266-1c1e52db06ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", beds: 2, baths: 1, sqft: 950, rating: 4.5, reviews: 201 }
];

const now = new Date().toISOString();

db.exec('DELETE FROM Property');

const insert = db.prepare(`
  INSERT INTO Property (id, name, type, location, priceNumeric, image, beds, baths, sqft, rating, reviews, createdAt, updatedAt)
  VALUES (@id, @name, @type, @location, @priceNumeric, @image, @beds, @baths, @sqft, @rating, @reviews, @createdAt, @updatedAt)
`);

for (const villa of villasData) {
  insert.run({ ...villa, createdAt: now, updatedAt: now });
}

console.log('Seeding finished! Total:', villasData.length, 'properties.');
db.close();
