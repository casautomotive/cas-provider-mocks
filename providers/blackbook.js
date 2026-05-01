const express = require('express');
const { faker } = require('@faker-js/faker');
const { decodeYear, vinSeed } = require('../lib/vin');

const app = express();
const PORT = process.env.BLACKBOOK_PORT || 3003;
const FAILURE_RATE = parseFloat(process.env.FAILURE_RATE ?? '0.2');

app.get('/usedvehicles', (req, res) => {
  if (Math.random() < FAILURE_RATE) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const vin = req.query.vin;
  if (!vin) return res.status(400).json({ error: 'vin query param required' });

  faker.seed(vinSeed(vin));
  const year = decodeYear(vin);

  const wholesale = {
    rough: faker.number.int({ min: 5000, max: 15000 }),
    average: faker.number.int({ min: 8000, max: 20000 }),
    clean: faker.number.int({ min: 11000, max: 27000 }),
  };
  const retail = {
    rough: faker.number.int({ min: 8000, max: 20000 }),
    average: faker.number.int({ min: 12000, max: 30000 }),
    clean: faker.number.int({ min: 16000, max: 42000 }),
  };

  res.json({
    usedVehicles: {
      usedVehicleList: [
        {
          vin,
          year,
          make: faker.vehicle.manufacturer(),
          model: faker.vehicle.model(),
          series: faker.helpers.arrayElement(['LE', 'XLE', 'SE', 'Limited', 'Sport']),
          style: faker.helpers.arrayElement(['4DR Sedan', '2DR Coupe', '4DR SUV', '4DR Truck']),
          mileage: faker.number.int({ min: 5000, max: 150000 }),
          valuationDate: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
          currency: 'USD',
          conditionGrade: faker.helpers.arrayElement(['Rough', 'Average', 'Clean', 'Extra Clean']),
          values: {
            wholesaleRough: wholesale.rough,
            wholesaleAverage: wholesale.average,
            wholesaleClean: wholesale.clean,
            retailRough: retail.rough,
            retailAverage: retail.average,
            retailClean: retail.clean,
            tradeInRough: Math.round(wholesale.rough * 0.9),
            tradeInAverage: Math.round(wholesale.average * 0.9),
            tradeInClean: Math.round(wholesale.clean * 0.9),
          },
        },
      ],
    },
  });
});

app.listen(PORT, () => console.log(`[BlackBook] http://localhost:${PORT}`));
