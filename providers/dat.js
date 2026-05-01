const express = require('express');
const { faker } = require('@faker-js/faker');
const { decodeYear, vinSeed } = require('../lib/vin');

const app = express();
const PORT = process.env.DAT_PORT || 3004;
const FAILURE_RATE = parseFloat(process.env.FAILURE_RATE ?? '0.2');

app.get('/vehicleEvaluation', (req, res) => {
  if (Math.random() < FAILURE_RATE) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const vin = req.query.vin;
  if (!vin) return res.status(400).json({ error: 'vin query param required' });

  faker.seed(vinSeed(vin));
  const year = decodeYear(vin);
  const powerKW = faker.number.int({ min: 70, max: 300 });

  res.json({
    vin,
    datEcode: faker.string.alphanumeric(10).toUpperCase(),
    make: faker.vehicle.manufacturer(),
    model: faker.vehicle.model(),
    subModel: faker.helpers.arrayElement(['Base', 'Sport', 'Premium', 'Executive', 'Elegance']),
    modelYear: year,
    firstRegistration: `${year}-${String(faker.number.int({ min: 1, max: 12 })).padStart(2, '0')}`,
    countryOfManufacture: faker.helpers.arrayElement(['Germany', 'France', 'Italy', 'Spain', 'United Kingdom', 'Sweden']),
    marketSegment: faker.helpers.arrayElement(['Compact', 'Mid-Size', 'Full-Size', 'Luxury', 'SUV', 'Sports']),
    bodyStyle: faker.helpers.arrayElement(['Sedan', 'Hatchback', 'Estate', 'SUV', 'Coupe', 'Convertible']),
    technicalData: {
      engineCapacityCC: faker.number.int({ min: 1000, max: 5000 }),
      powerKW,
      powerHP: Math.round(powerKW * 1.341),
      fuelType: faker.helpers.arrayElement(['Petrol', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid']),
      transmission: faker.helpers.arrayElement(['Manual', 'Automatic', 'CVT', 'DSG']),
      doors: faker.helpers.arrayElement([2, 3, 4, 5]),
      seats: faker.helpers.arrayElement([2, 4, 5, 7]),
      weightKG: faker.number.int({ min: 1100, max: 3000 }),
      co2EmissionGKM: faker.number.int({ min: 0, max: 250 }),
    },
    marketValue: {
      retailPrice: faker.number.int({ min: 10000, max: 90000 }),
      tradeInPrice: faker.number.int({ min: 8000, max: 72000 }),
      privatePartyPrice: faker.number.int({ min: 9000, max: 81000 }),
      currency: 'EUR',
      valuationDate: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
    },
  });
});

app.listen(PORT, () => console.log(`[DAT]       http://localhost:${PORT}`));
