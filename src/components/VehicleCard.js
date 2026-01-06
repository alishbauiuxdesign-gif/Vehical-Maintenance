import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const VehicleCard = ({ vehicle, onMaintain, onEdit, onDelete }) => {
    return (
        <View style={styles.card}>
            <Image source={{ uri: vehicle.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={1}>{vehicle.name}</Text>
                <Text style={styles.description}>{vehicle.model} • {vehicle.type}</Text>

                <View style={styles.actions}>
                    <TouchableOpacity style={[styles.button, styles.maintainButton]} onPress={onMaintain}>
                        <Ionicons name="construct" size={16} color="#fff" />
                        <Text style={styles.buttonText}>Maintain</Text>
                    </TouchableOpacity>

                    <View style={styles.iconRow}>
                        <TouchableOpacity style={[styles.iconButton, styles.editButton]} onPress={onEdit}>
                            <Ionicons name="create-outline" size={18} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.iconButton, styles.deleteButton]} onPress={onDelete}>
                            <Ionicons name="trash-outline" size={18} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 16,
        marginHorizontal: 4,
        flex: 1, // For grid
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 170,
        resizeMode: 'cover',
    },
    content: {
        padding: 12,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    description: {
        fontSize: 10,
        color: '#666',
        marginBottom: 12,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 8,
    },
    maintainButton: {
        backgroundColor: '#4A90E2',
        flex: 1.5,
        marginRight: 4,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 9,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    iconRow: {
        flexDirection: 'row',
    },
    iconButton: {
        padding: 6,
        borderRadius: 6,
        marginLeft: 4,
    },
    editButton: {
        backgroundColor: '#F5A623',
    },
    deleteButton: {
        backgroundColor: '#D0021B',
    },
});

export default VehicleCard;
