const express = require('express');
const { faker } = require('@faker-js/faker');
const { vinSeed } = require('../lib/vin');

const app = express();
const PORT = process.env.VINLINK_PORT || 3002;
const FAILURE_RATE = parseFloat(process.env.FAILURE_RATE ?? '0.2');

app.get('/', (req, res) => {
  if (Math.random() < FAILURE_RATE) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const vin = req.query.vin;
  if (!vin) return res.status(400).json({ error: 'vin query param required' });

  faker.seed(vinSeed(vin));

  res.json({
    REPORTS: {
      REPORT: {
        VINPOWER: {
          VIN: {
            DECODED: {
              ITEM: [
                { name: 'Vehicle Class', value: faker.helpers.arrayElement(['Passenger Car', 'Light Truck', 'SUV', 'Minivan']) },
                { name: 'Assy. Plant', value: vin[10] },
                { name: 'Production Seq. Number', value: vin.substring(11) },
                { name: 'Restraint System', value: faker.helpers.arrayElement(['Active Belts', 'Passive Belts', 'Air Bags + Active Belts']) },
                { name: 'MPG', value: `${faker.number.int({ min: 18, max: 45 })} City / ${faker.number.int({ min: 24, max: 55 })} Hwy` },
                { name: 'AAIA', value: faker.string.numeric(7) },
                { name: 'AAIA_ENGINE', value: faker.string.numeric(5) },
                { name: 'Check Digit', value: vin[8] },
              ],
            },
          },
        },
      },
    },
  });
});

app.listen(PORT, () => console.log(`[VinLink]   http://localhost:${PORT}`));
