import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, TextInput, FlatList, Modal, Alert } from 'react-native';
import { VehicleContext } from '../context/VehicleContext';
import { Ionicons } from '@expo/vector-icons';

const CustomDropdown = ({ label, value, options, onSelect }) => {
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.inputGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity style={styles.dropdownButton} onPress={() => setVisible(true)}>
                <Text style={value ? styles.dropdownText : styles.placeholderText}>
                    {value || 'Select ' + label}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#666" />
            </TouchableOpacity>

            <Modal visible={visible} transparent animationType="fade">
                <TouchableOpacity style={styles.modalOverlay} onPress={() => setVisible(false)}>
                    <View style={styles.modalContent}>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.modalItem}
                                    onPress={() => {
                                        onSelect(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={styles.modalItemText}>{item}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const MaintenanceScreen = ({ route, navigation }) => {
    const { vehicleId } = route.params;
    const { vehicles, addMaintenance, deleteVehicle, deleteMaintenance } = useContext(VehicleContext);

    const vehicle = vehicles.find(v => v.id === vehicleId);

    const [type, setType] = useState('');
    const [date, setDate] = useState('');
    const [cost, setCost] = useState('');

    if (!vehicle) return null;

    const handleAddMaintenance = () => {
        if (!type || !date || !cost) {
            Alert.alert('Error', 'Please fill all maintenance details.');
            return;
        }

        addMaintenance(vehicleId, { type, date, cost });
        setType('');
        setDate('');
        setCost('');
    };

    const handleEditVehicle = () => {
        navigation.navigate('AddVehicle', { vehicleId });
    };

    const handleDeleteVehicle = () => {
        deleteVehicle(vehicleId);
        navigation.popToTop();
    };

    const handleDeleteMaintenance = (id) => {
        deleteMaintenance(vehicleId, id);
    };

    const maintenanceOptions = [
        'Oil Change',
        'Tire Rotation',
        'Brake Service',
        'Battery Replacement',
        'General Service',
        'Custom'
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={true} persistentScrollbar={true}>
            {/* Top Section: Vehicle Info */}
            <View style={styles.headerCard}>
                <View style={styles.headerInfo}>
                    <Image source={{ uri: vehicle.image }} style={styles.headerImage} />
                    <View style={styles.headerText}>
                        <Text style={styles.vehicleName}>{vehicle.name}</Text>
                        <Text style={styles.vehicleDetail}>{vehicle.model} • {vehicle.numberPlate}</Text>
                    </View>
                </View>

                <View style={styles.actionButtons}>
                    <TouchableOpacity style={[styles.actionBtn, styles.editBtn]} onPress={handleEditVehicle}>
                        <Ionicons name="create-outline" size={16} color="#fff" />
                        <Text style={styles.btnText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]} onPress={handleDeleteVehicle}>
                        <Ionicons name="trash-outline" size={16} color="#fff" />
                        <Text style={styles.btnText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Add Maintenance Form */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Add Maintenance</Text>
                <View style={styles.form}>
                    <CustomDropdown
                        label="Service Type"
                        value={type}
                        options={maintenanceOptions}
                        onSelect={setType}
                    />

                    <View style={styles.row}>
                        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                            <Text style={styles.label}>Date</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="YYYY-MM-DD"
                                value={date}
                                onChangeText={setDate}
                            />
                        </View>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <Text style={styles.label}>Cost ($)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="0.00"
                                value={cost}
                                onChangeText={setCost}
                                keyboardType="numeric"
                            />
                        </View>
                    </View>

                    <TouchableOpacity style={styles.addBtn} onPress={handleAddMaintenance}>
                        <Text style={styles.addBtnText}>Add Record</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Maintenance List */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Maintenance History</Text>
                {vehicle.maintenanceRecords && vehicle.maintenanceRecords.length > 0 ? (
                    vehicle.maintenanceRecords.map((record) => (
                        <View key={record.id} style={styles.recordCard}>
                            <View>
                                <Text style={styles.recordType}>{record.type}</Text>
                                <Text style={styles.recordDate}>{record.date}</Text>
                            </View>
                            <View style={styles.recordRight}>
                                <Text style={styles.recordCost}>${record.cost}</Text>
                                <TouchableOpacity onPress={() => handleDeleteMaintenance(record.id)}>
                                    <Ionicons name="trash-bin-outline" size={18} color="#D0021B" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                ) : (
                    <Text style={styles.emptyText}>No maintenance records yet.</Text>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
        padding: 16,
    },
    headerCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 16,
    },
    headerText: {
        flex: 1,
    },
    vehicleName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    vehicleDetail: {
        fontSize: 14,
        color: '#666',
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 12,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginLeft: 10,
    },
    editBtn: {
        backgroundColor: '#F5A623',
    },
    deleteBtn: {
        backgroundColor: '#D0021B',
    },
    btnText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    form: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    inputGroup: {
        marginBottom: 12,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#666',
        marginBottom: 4,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#FAFAFA',
        fontSize: 14,
    },
    dropdownButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 10,
        backgroundColor: '#FAFAFA',
    },
    dropdownText: {
        fontSize: 14,
        color: '#333',
    },
    placeholderText: {
        fontSize: 14,
        color: '#999',
    },
    addBtn: {
        backgroundColor: '#4A90E2',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    addBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    recordCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderLeftWidth: 4,
        borderLeftColor: '#4A90E2',
        shadowColor: '#000',
        elevation: 1,
    },
    recordType: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    recordDate: {
        fontSize: 12,
        color: '#666',
    },
    recordRight: {
        alignItems: 'flex-end',
    },
    recordCost: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4A90E2',
        marginBottom: 4,
    },
    emptyText: {
        color: '#999',
        textAlign: 'center',
        marginTop: 10,
    },
    // Modal styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        maxHeight: 250,
    },
    modalItem: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    modalItemText: {
        fontSize: 15,
        color: '#333',
        textAlign: 'center',
    },
});

export default MaintenanceScreen;
