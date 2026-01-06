import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VehicleContext } from '../context/VehicleContext';
import VehicleCard from '../components/VehicleCard';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
    const { vehicles, deleteVehicle } = useContext(VehicleContext);

    const handleDelete = (id) => {
        deleteVehicle(id);
    };

    const renderItem = ({ item }) => {
        return (
            <VehicleCard
                vehicle={item}
                onMaintain={() => navigation.navigate('Maintenance', { vehicleId: item.id })}
                onEdit={() => navigation.navigate('AddVehicle', { vehicleId: item.id })}
                onDelete={() => handleDelete(item.id)}
            />
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <FlatList
                    data={vehicles}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.list}
                    columnWrapperStyle={styles.columnWrapper}
                    showsVerticalScrollIndicator={true}
                    persistentScrollbar={true}
                />
            </View>
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('AddVehicle')}
                >
                    <Ionicons name="add-circle" size={24} color="#fff" style={styles.addIcon} />
                    <Text style={styles.addButtonText}>Add New Vehicle</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    content: {
        flex: 1,
    },
    list: {
        padding: 16,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    footer: {
        paddingHorizontal: 16,
        paddingBottom: Platform.OS === 'ios' ? 0 : 20,
        backgroundColor: '#F7F9FC',
    },
    addButton: {
        backgroundColor: '#4A90E2',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
    addIcon: {
        marginRight: 8,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default HomeScreen;
