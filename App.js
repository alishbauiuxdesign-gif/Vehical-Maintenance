import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { VehicleProvider } from './src/context/VehicleContext';

export default function App() {
    useEffect(() => {
        if (Platform.OS === 'web') {
            const style = document.createElement('style');
            style.type = 'text/css';
            style.innerHTML = `
                body {
                    overflow: auto !important;
                }
            `;
            document.head.appendChild(style);
        }
    }, []);
    return (
        <VehicleProvider>
            <SafeAreaProvider style={{ flex: 1 }}>
                <AppNavigator />
            </SafeAreaProvider>
        </VehicleProvider>
    );
}
