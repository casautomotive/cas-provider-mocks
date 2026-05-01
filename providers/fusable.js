const express = require('express');
const { faker } = require('@faker-js/faker');
const { vinSeed } = require('../lib/vin');

const app = express();
const PORT = process.env.FUSABLE_PORT || 3005;
const FAILURE_RATE = parseFloat(process.env.FAILURE_RATE ?? '0.2');

app.get('/decode', (req, res) => {
  if (Math.random() < FAILURE_RATE) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const vin = req.query.vin;
  if (!vin) return res.status(400).json({ error: 'vin query param required' });

  faker.seed(vinSeed(vin));

  const displacementL = faker.number.float({ min: 2.5, max: 8.0, fractionDigits: 1 });
  const axleRatio = faker.number.float({ min: 3.0, max: 4.56, fractionDigits: 2 });

  res.json({
    vin,
    truckClass: faker.helpers.arrayElement(['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5']),
    cabStyle: faker.helpers.arrayElement(['Regular Cab', 'Extended Cab', 'Crew Cab', 'Mega Cab']),
    bedLength: faker.helpers.arrayElement(['5.5 ft', '6.5 ft', '8 ft']),
    gvwr: faker.number.int({ min: 6000, max: 14000 }),
    payload: faker.number.int({ min: 1000, max: 4000 }),
    towingCapacity: faker.number.int({ min: 5000, max: 35000 }),
    fourWheelDrive: faker.datatype.boolean(),
    engine: {
      make: faker.helpers.arrayElement(['Ford', 'GM', 'Ram', 'Toyota', 'Cummins', 'Duramax']),
      model: faker.helpers.arrayElement(['5.0L V8', '6.2L V8', '3.5L EcoBoost', '6.7L Power Stroke', '6.6L Duramax']),
      displacementL,
      horsepowerHP: faker.number.int({ min: 250, max: 500 }),
      torqueLbFt: faker.number.int({ min: 300, max: 1000 }),
      cylinders: faker.helpers.arrayElement([6, 8, 10]),
      fuelType: faker.helpers.arrayElement(['Gasoline', 'Diesel', 'Flex-Fuel']),
      induction: faker.helpers.arrayElement(['Naturally Aspirated', 'Turbocharged', 'Supercharged']),
    },
    axles: [
      { position: 'front', ratio: axleRatio, type: faker.helpers.arrayElement(['Independent', 'Solid Axle', 'Twin I-Beam']) },
      { position: 'rear', ratio: axleRatio, type: faker.helpers.arrayElement(['Solid Axle', 'Independent']) },
    ],
    transmission: faker.helpers.arrayElement(['6-Speed Manual', '6-Speed Automatic', '8-Speed Automatic', '10-Speed Automatic']),
    brakeType: faker.helpers.arrayElement(['4-Wheel Disc', 'Front Disc/Rear Drum']),
    suspensionFront: faker.helpers.arrayElement(['Independent', 'Twin I-Beam', 'Solid Axle']),
    suspensionRear: faker.helpers.arrayElement(['Leaf Spring', 'Coil Spring', 'Air Suspension']),
  });
});

app.listen(PORT, () => console.log(`[Fusable]   http://localhost:${PORT}`));
