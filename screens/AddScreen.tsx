import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, MenuItem } from '../types/navigation';
import { Picker } from '@react-native-picker/picker';

// Props type for AddScreen
// Includes navigation from react-navigation and setMenuItems function from App
type Props = NativeStackScreenProps<RootStackParamList, 'AddScreen'> & {
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};

const AddScreen: React.FC<Props> = ({ navigation, setMenuItems }) => {
    // State for each input field
    const [name, setName] = useState(''); // Dish name
    const [description, setDescription] = useState(''); // Dish description
    const [selectedCourse, setSelectedCourse] = useState('Starter'); // Default selected course
    const [price, setPrice] = useState(''); // Dish price as string

    // Animation value for scaling Add button
    const scaleAnim = useRef(new Animated.Value(1)).current;

    // State to prevent double-tapping the Add button
    const [isAdding, setIsAdding] = useState(false);

    // Function to handle adding a new menu item
    const handleAddItem = () => {
        // Validate that all fields are filled
        if (!name || !description || !selectedCourse || !price) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // Prevent multiple presses
        if (isAdding) return;
        setIsAdding(true);

        // Create new menu item object with a unique ID
        const newItem: MenuItem = {
            id: Date.now().toString(),
            name,
            course: selectedCourse,
            price: parseFloat(price) || 0
        };


        // Update menu items in App state
        setMenuItems(prev => [...prev, newItem]);

        // Animate button: shrink then restore
        Animated.sequence([
            Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start(() => {
            // Reset adding flag and navigate back to HomeScreen
            setIsAdding(false);
            navigation.goBack();
        });

        // Reset input fields after adding
        setName('');
        setDescription('');
        setSelectedCourse('Starter');
        setPrice('');
    };

    return (
        <View style={styles.container}>
            {/* Screen title */}
            <Text style={styles.title}>Add Menu Item</Text>

            {/* Name input */}
            <Text style={styles.label}>Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter item name"
                value={name}
                onChangeText={setName}
            />

            {/* Description input */}
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter item description"
                value={description}
                onChangeText={setDescription}
            />

            {/* Course picker */}
            <Text style={styles.label}>Course</Text>
            <View style={styles.pickerWrapper}>
                <Picker
                    selectedValue={selectedCourse}
                    onValueChange={setSelectedCourse}
                    style={styles.picker}
                >
                    <Picker.Item label="Starter" value="Starter" />
                    <Picker.Item label="Main" value="Main" />
                    <Picker.Item label="Dessert" value="Dessert" />
                </Picker>
            </View>

            {/* Price input */}
            <Text style={styles.label}>Price</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter price"
                keyboardType="numeric"
                value={price}
                onChangeText={text => {
                    // Allow only numbers and one decimal point
                    const formatted = text.replace(/[^0-9.]/g, '');
                    const parts = formatted.split('.');
                    setPrice(parts.length > 2 ? parts[0] + '.' + parts[1] : formatted);
                }}
            />

            {/* Add button with animated scaling */}
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Pressable style={styles.button} onPress={handleAddItem}>
                    <Text style={styles.buttonText}>Add</Text>
                </Pressable>
            </Animated.View>
        </View>
    );
};

export default AddScreen;

// Styles for AddScreen components
const styles = StyleSheet.create({
    container: {
        flex: 1,                   // Take full screen height
        backgroundColor: '#f7a54e', // Orange background
        alignItems: 'center',       // Center horizontally
        padding: 20,                // Screen padding
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#000',
        textAlign: 'center',
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
    },
    input: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 10,
        fontSize: 16,
        marginBottom: 10,
        textAlign: 'center',
    },
    pickerWrapper: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 10,
        height: 50,
        justifyContent: 'center',
        marginBottom: 10,
        overflow: 'hidden', // Ensures rounded corners on Android
    },
    picker: {
        width: '100%',
        height: '100%',
    },
    button: {
        backgroundColor: '#000',
        paddingVertical: 15,
        paddingHorizontal: 50,
        borderRadius: 10,
        marginTop: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
