export const dummyVehicles = [
  {
    id: '1',
    name: 'Toyota Camry',
    model: '2020',
    numberPlate: 'ABC-123',
    type: 'Car',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG95b3RhJTIwY2Ftcnl8ZW58MHx8MHx8fDA%3D',
    maintenanceRecords: [
      { id: 'm1', type: 'Oil Change', date: '2023-10-01', cost: '50' },
      { id: 'm2', type: 'Tire Rotation', date: '2023-12-15', cost: '30' },
    ],
  },
  {
    id: '2',
    name: 'Honda CBR',
    model: '2022',
    numberPlate: 'XYZ-987',
    type: 'Bike',
    fuelType: 'Petrol',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW90b3JiaWtlfGVufDB8MHwwfHx8MA%3D%3D',
    maintenanceRecords: [],
  },
  {
    id: '3',
    name: 'Ford F-150',
    model: '2019',
    numberPlate: 'TRK-555',
    type: 'Truck',
    fuelType: 'Diesel',
    image: 'https://images.unsplash.com/photo-1550564956-8f91ea20818d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9yZCUyZGYxNTB8ZW58MHx8MHx8fDA%3D',
    maintenanceRecords: [
      { id: 'm3', type: 'Brake Pad Replacement', date: '2024-01-10', cost: '150' },
    ],
  },
];
