import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { VehicleContext } from '../context/VehicleContext';
import { Ionicons } from '@expo/vector-icons';

const CustomDropdown = ({ label, value, options, onSelect }) => {
    const [visible, setVisible] = useState(false);
    return (
        <View style={styles.inputGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity style={styles.dropdownButton} onPress={() => setVisible(!visible)}>
                <Text style={value ? styles.dropdownText : styles.placeholderText}>
                    {value || `Select ${label}`}
                </Text>
                <Ionicons name={visible ? "chevron-up" : "chevron-down"} size={20} color="#666" />
            </TouchableOpacity>
            {visible && (
                <View style={styles.dropdownOptions}>
                    {options.map((option) => (
                        <TouchableOpacity
                            key={option}
                            style={styles.option}
                            onPress={() => {
                                onSelect(option);
                                setVisible(false);
                            }}
                        >
                            <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

const AddVehicleScreen = ({ navigation, route }) => {
    const { addVehicle, updateVehicle, vehicles } = useContext(VehicleContext);
    const { vehicleId } = route.params || {};

    const [name, setName] = useState('');
    const [model, setModel] = useState('');
    const [numberPlate, setNumberPlate] = useState('');
    const [type, setType] = useState('');
    const [fuelType, setFuelType] = useState('');
    const [image, setImage] = useState('');

    const isEditing = !!vehicleId;

    useEffect(() => {
        if (isEditing) {
            const vehicle = vehicles.find(v => v.id === vehicleId);
            if (vehicle) {
                setName(vehicle.name);
                setModel(vehicle.model);
                setNumberPlate(vehicle.numberPlate);
                setType(vehicle.type);
                setFuelType(vehicle.fuelType);
                setImage(vehicle.image);
            }
        }
    }, [vehicleId, vehicles]);

    const handleSubmit = () => {
        if (!name || !model || !type) {
            Alert.alert('Error', 'Please fill in the required fields (Name, Model, Type).');
            return;
        }

        const vehicleData = {
            name,
            model,
            numberPlate,
            type,
            fuelType,
            image: image || 'https://via.placeholder.com/150',
        };

        if (isEditing) {
            updateVehicle(vehicleId, vehicleData);
        } else {
            addVehicle(vehicleData);
        }
        navigation.goBack();
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={true} persistentScrollbar={true}>
            <Text style={styles.headerTitle}>{isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}</Text>

            {image ? (
                <View style={styles.imagePreviewContainer}>
                    <Image source={{ uri: image }} style={styles.imagePreview} />
                </View>
            ) : null}

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Vehicle Name</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="car-sport-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Toyota Camry"
                            value={name}
                            onChangeText={setName}
                        />
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Model Year</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. 2022"
                            value={model}
                            onChangeText={setModel}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Number Plate</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="barcode-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. ABC-123"
                            value={numberPlate}
                            onChangeText={setNumberPlate}
                        />
                    </View>
                </View>

                <CustomDropdown
                    label="Vehicle Type"
                    value={type}
                    options={['Car', 'Bike', 'Truck']}
                    onSelect={setType}
                />

                <CustomDropdown
                    label="Fuel Type"
                    value={fuelType}
                    options={['Petrol', 'Diesel', 'Electric', 'Hybrid']}
                    onSelect={setFuelType}
                />

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Image URL</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="image-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="https://..."
                            value={image}
                            onChangeText={setImage}
                            autoCapitalize="none"
                        />
                    </View>
                </View>

                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>{isEditing ? 'Update Vehicle' : 'Add Vehicle'}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    content: {
        padding: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    imagePreviewContainer: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        backgroundColor: '#eee',
    },
    imagePreview: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    form: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E1E8F0',
        borderRadius: 10,
        paddingHorizontal: 12,
        backgroundColor: '#F9FAFB',
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 48,
        fontSize: 16,
        color: '#333',
    },
    dropdownButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E1E8F0',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 48,
        backgroundColor: '#F9FAFB',
    },
    dropdownText: {
        fontSize: 16,
        color: '#333',
    },
    placeholderText: {
        fontSize: 16,
        color: '#9BA3AF',
    },
    dropdownOptions: {
        marginTop: 4,
        borderWidth: 1,
        borderColor: '#E1E8F0',
        borderRadius: 10,
        backgroundColor: '#fff',
        overflow: 'hidden',
    },
    option: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    optionText: {
        fontSize: 16,
        color: '#333',
    },
    submitButton: {
        backgroundColor: '#4A90E2',
        height: 54,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        shadowColor: '#4A90E2',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddVehicleScreen;
