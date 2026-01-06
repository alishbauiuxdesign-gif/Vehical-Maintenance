import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

const DB_NAME = 'vehicle_maintenance.db';

// Web Fallback implementation using localStorage
const webStorage = {
    getItem: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            return null;
        }
    },
    setItem: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) { }
    }
};

const isWeb = Platform.OS === 'web';

export const initDatabase = async () => {
    if (isWeb) {
        if (!webStorage.getItem('vehicles')) webStorage.setItem('vehicles', []);
        if (!webStorage.getItem('maintenance')) webStorage.setItem('maintenance', []);
        return null;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.execAsync('PRAGMA foreign_keys = ON;');
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      model TEXT,
      numberPlate TEXT,
      type TEXT,
      fuelType TEXT,
      image TEXT
    );
  `);
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS maintenance_records (
      id TEXT PRIMARY KEY NOT NULL,
      vehicleId TEXT NOT NULL,
      type TEXT NOT NULL,
      date TEXT NOT NULL,
      cost TEXT,
      FOREIGN KEY (vehicleId) REFERENCES vehicles (id) ON DELETE CASCADE
    );
  `);
    return db;
};

export const getVehicles = async () => {
    if (isWeb) {
        const vehicles = webStorage.getItem('vehicles') || [];
        const maintenance = webStorage.getItem('maintenance') || [];
        return vehicles.map(v => ({
            ...v,
            maintenanceRecords: maintenance.filter(m => m.vehicleId === v.id)
        }));
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    const vehicles = await db.getAllAsync('SELECT * FROM vehicles');
    const vehiclesWithRecords = await Promise.all(
        vehicles.map(async (vehicle) => {
            const records = await db.getAllAsync(
                'SELECT * FROM maintenance_records WHERE vehicleId = ?',
                [vehicle.id]
            );
            return { ...vehicle, maintenanceRecords: records };
        })
    );
    return vehiclesWithRecords;
};

export const insertVehicle = async (vehicle) => {
    if (isWeb) {
        const vehicles = webStorage.getItem('vehicles') || [];
        // Extract only properties relevant to the vehicle table
        const { maintenanceRecords, ...vehicleData } = vehicle;
        webStorage.setItem('vehicles', [...vehicles, vehicleData]);
        return;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.runAsync(
        'INSERT INTO vehicles (id, name, model, numberPlate, type, fuelType, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [vehicle.id, vehicle.name, vehicle.model, vehicle.numberPlate, vehicle.type, vehicle.fuelType, vehicle.image]
    );
};

export const updateVehicleDb = async (id, vehicle) => {
    if (isWeb) {
        const vehicles = webStorage.getItem('vehicles') || [];
        const updated = vehicles.map(v => v.id === id ? { ...v, ...vehicle, id } : v);
        webStorage.setItem('vehicles', updated);
        return;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.runAsync(
        'UPDATE vehicles SET name = ?, model = ?, numberPlate = ?, type = ?, fuelType = ?, image = ? WHERE id = ?',
        [vehicle.name, vehicle.model, vehicle.numberPlate, vehicle.type, vehicle.fuelType, vehicle.image, id]
    );
};

export const deleteVehicleDb = async (id) => {
    if (isWeb) {
        const vehicles = webStorage.getItem('vehicles') || [];
        const maintenance = webStorage.getItem('maintenance') || [];
        webStorage.setItem('vehicles', vehicles.filter(v => v.id !== id));
        webStorage.setItem('maintenance', maintenance.filter(m => m.vehicleId !== id));
        return;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.runAsync('DELETE FROM vehicles WHERE id = ?', [id]);
};

export const insertMaintenance = async (vehicleId, record) => {
    if (isWeb) {
        const maintenance = webStorage.getItem('maintenance') || [];
        webStorage.setItem('maintenance', [...maintenance, { ...record, vehicleId }]);
        return;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.runAsync(
        'INSERT INTO maintenance_records (id, vehicleId, type, date, cost) VALUES (?, ?, ?, ?, ?)',
        [record.id, vehicleId, record.type, record.date, record.cost]
    );
};

export const deleteMaintenanceDb = async (maintenanceId) => {
    if (isWeb) {
        const maintenance = webStorage.getItem('maintenance') || [];
        webStorage.setItem('maintenance', maintenance.filter(m => m.id !== maintenanceId));
        return;
    }

    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.runAsync('DELETE FROM maintenance_records WHERE id = ?', [maintenanceId]);
};
