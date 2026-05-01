const express = require('express');
const { faker } = require('@faker-js/faker');
const { decodeYear, vinSeed } = require('../lib/vin');

const app = express();
const PORT = process.env.NHTSA_PORT || 3001;
const FAILURE_RATE = parseFloat(process.env.FAILURE_RATE ?? '0.2');

app.get('/vehicles/DecodeVin/:vin', (req, res) => {
  if (Math.random() < FAILURE_RATE) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const { vin } = req.params;
  faker.seed(vinSeed(vin));
  const year = decodeYear(vin);

  res.json({
    Count: 19,
    Message: 'Results returned successfully',
    SearchCriteria: `VIN:${vin}`,
    Results: [
      { Variable: 'Make', Value: faker.vehicle.manufacturer(), ValueId: String(faker.number.int({ min: 1, max: 999 })), VariableId: 26 },
      { Variable: 'Model', Value: faker.vehicle.model(), ValueId: String(faker.number.int({ min: 1, max: 999 })), VariableId: 28 },
      { Variable: 'Model Year', Value: String(year), ValueId: String(year), VariableId: 29 },
      { Variable: 'Body Class', Value: faker.helpers.arrayElement(['Sedan/Saloon', 'Sport Utility Vehicle (SUV)/Multi-Purpose Vehicle (MPV)', 'Pickup', 'Hatchback/Liftback/Notchback']), ValueId: '3', VariableId: 5 },
      { Variable: 'Trim', Value: faker.helpers.arrayElement(['LE', 'XLE', 'SE', 'Limited', 'Sport', 'Platinum']), ValueId: '', VariableId: 38 },
      { Variable: 'Drive Type', Value: faker.helpers.arrayElement(['FWD/Front-Wheel Drive', 'RWD/Rear-Wheel Drive', 'AWD/All-Wheel Drive', '4WD/4-Wheel Drive/4x4']), ValueId: '2', VariableId: 15 },
      { Variable: 'Vehicle Type', Value: faker.helpers.arrayElement(['PASSENGER CAR', 'MULTIPURPOSE PASSENGER VEHICLE (MPV)', 'TRUCK']), ValueId: '2', VariableId: 39 },
      { Variable: 'Fuel Type - Primary', Value: faker.vehicle.fuel(), ValueId: '3', VariableId: 24 },
      { Variable: 'Manufacturer Name', Value: faker.company.name(), ValueId: '', VariableId: 27 },
      { Variable: 'Plant Country', Value: faker.location.country(), ValueId: '', VariableId: 75 },
      { Variable: 'Plant City', Value: faker.location.city(), ValueId: '', VariableId: 62 },
      { Variable: 'Gross Vehicle Weight Rating From', Value: faker.helpers.arrayElement(['Class 1: 6,000 lb or less (2,722 kg or less)', 'Class 2: 6,001 - 10,000 lb (2,722 - 4,536 kg)']), ValueId: '1', VariableId: 25 },
      { Variable: 'Seat Belt Type', Value: faker.helpers.arrayElement(['Manual', 'Automatic']), ValueId: '1', VariableId: 118 },
      { Variable: 'Front Air Bag Locations', Value: faker.helpers.arrayElement(['1st Row (Driver and Passenger)', '1st Row (Driver)', 'Not Applicable']), ValueId: '1', VariableId: 65 },
      { Variable: 'Tire Pressure Monitoring System (TPMS) Type', Value: faker.helpers.arrayElement(['Direct', 'Indirect', 'Not Applicable']), ValueId: '1', VariableId: 168 },
      { Variable: 'Engine Number of Cylinders', Value: String(faker.helpers.arrayElement([4, 6, 8])), ValueId: '', VariableId: 9 },
      { Variable: 'Displacement (L)', Value: String(faker.number.float({ min: 1.0, max: 6.0, fractionDigits: 1 })), ValueId: '', VariableId: 13 },
      { Variable: 'Engine Brake (hp) From', Value: String(faker.number.int({ min: 150, max: 450 })), ValueId: '', VariableId: 71 },
      { Variable: 'Doors', Value: String(faker.helpers.arrayElement([2, 4])), ValueId: '', VariableId: 14 },
    ],
  });
});

app.listen(PORT, () => console.log(`[NHTSA]     http://localhost:${PORT}`));
