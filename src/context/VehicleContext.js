import React, { createContext, useState, useEffect } from 'react';
import {
    initDatabase,
    getVehicles,
    insertVehicle,
    updateVehicleDb,
    deleteVehicleDb,
    insertMaintenance,
    deleteMaintenanceDb
} from '../db/database';

export const VehicleContext = createContext();

export const VehicleProvider = ({ children }) => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            await initDatabase();
            const data = await getVehicles();
            setVehicles(data);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const addVehicle = async (vehicle) => {
        const newId = Date.now().toString();
        const newVehicle = { ...vehicle, id: newId, maintenanceRecords: [] };

        // Optimistic update
        setVehicles(prev => [...prev, newVehicle]);

        try {
            await insertVehicle(newVehicle);
        } catch (error) {
            console.error('Error adding vehicle to DB:', error);
            // Re-fetch to ensure state is in sync if DB failed
            loadData();
        }
    };

    const updateVehicle = async (id, updatedVehicle) => {
        // Optimistic update
        setVehicles(prev => prev.map((v) => (v.id === id ? { ...v, ...updatedVehicle } : v)));

        try {
            await updateVehicleDb(id, updatedVehicle);
        } catch (error) {
            console.error('Error updating vehicle in DB:', error);
            loadData();
        }
    };

    const deleteVehicle = async (id) => {
        // Optimistic update
        setVehicles(prev => prev.filter((v) => v.id !== id));

        try {
            await deleteVehicleDb(id);
        } catch (error) {
            console.error('Error deleting vehicle from DB:', error);
            loadData();
        }
    };

    const addMaintenance = async (vehicleId, maintenance) => {
        const newId = Date.now().toString();
        const newMaintenance = { ...maintenance, id: newId };

        // Optimistic update
        setVehicles(prev =>
            prev.map((v) => {
                if (v.id === vehicleId) {
                    return {
                        ...v,
                        maintenanceRecords: [...(v.maintenanceRecords || []), newMaintenance],
                    };
                }
                return v;
            })
        );

        try {
            await insertMaintenance(vehicleId, newMaintenance);
        } catch (error) {
            console.error('Error adding maintenance to DB:', error);
            loadData();
        }
    };

    const deleteMaintenance = async (vehicleId, maintenanceId) => {
        // Optimistic update
        setVehicles(prev =>
            prev.map((v) => {
                if (v.id === vehicleId) {
                    return {
                        ...v,
                        maintenanceRecords: (v.maintenanceRecords || []).filter((m) => m.id !== maintenanceId),
                    };
                }
                return v;
            })
        );

        try {
            await deleteMaintenanceDb(maintenanceId);
        } catch (error) {
            console.error('Error deleting maintenance from DB:', error);
            loadData();
        }
    };

    return (
        <VehicleContext.Provider
            value={{
                vehicles,
                loading,
                addVehicle,
                updateVehicle,
                deleteVehicle,
                addMaintenance,
                deleteMaintenance,
                refreshData: loadData,
            }}
        >
            {children}
        </VehicleContext.Provider>
    );
};
