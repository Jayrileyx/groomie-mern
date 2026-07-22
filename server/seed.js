/**
 * Seed script — populates groomers and 7-day slots.
 * Run once: node seed.js
 */
const mongoose = require('mongoose');
const Groomer = require('./models/Groomer');
const Slot = require('./models/Slot');
require('dotenv').config();

const groomers = [
  { name: 'Happy Paws Grooming', city: 'Houston', address: '123 Main St', phone: '713-555-0101', rating: 4.8 },
  { name: 'Pampered Pets Salon', city: 'Houston', address: '456 Oak Ave', phone: '713-555-0202', rating: 4.6 },
  { name: 'Fluffy Friends Spa',  city: 'Austin',  address: '789 Elm Rd',  phone: '512-555-0303', rating: 4.9 },
  { name: 'The Bark Boutique',   city: 'Austin',  address: '321 Pine St', phone: '512-555-0404', rating: 4.5 },
  { name: 'Dallas Dog Wash',       city: 'Dallas',       address: '654 Cedar Ln',  phone: '214-555-0505', rating: 4.7 },
  { name: 'Alamo City Groomers',   city: 'San Antonio',  address: '101 River Walk', phone: '210-555-0601', rating: 4.8 },
  { name: 'SA Paw Spa',            city: 'San Antonio',  address: '202 Mission Rd', phone: '210-555-0702', rating: 4.5 },
  { name: 'Lone Star Pet Salon',   city: 'San Antonio',  address: '303 Broadway St', phone: '210-555-0803', rating: 4.6 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Groomer.deleteMany();
  await Slot.deleteMany();

  const created = await Groomer.insertMany(groomers);

  const slots = [];
  for (const groomer of created) {
    for (let d = 0; d < 7; d++) {
      const date = new Date();
      date.setDate(date.getDate() + d);
      const dateStr = date.toISOString().split('T')[0];
      for (let h = 8; h < 17; h++) {
        for (const m of [0, 30]) {
          slots.push({
            groomer: groomer._id,
            date: dateStr,
            time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
            available: true,
          });
        }
      }
    }
  }

  await Slot.insertMany(slots);
  console.log(`Seeded ${created.length} groomers and ${slots.length} slots.`);
  mongoose.disconnect();
}

seed().catch(console.error);
