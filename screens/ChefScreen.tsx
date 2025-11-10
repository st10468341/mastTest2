// src/screens/ChefScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, Alert } from 'react-native';
import { useMenu } from '../data/menuData';
import { Course } from '../data/menuTypes';

const initial = { name: '', description: '', course: 'Starter' as Course, price: '' };

export default function ChefScreen({ navigation }: any) {
    const { menu, addItem, removeItem } = useMenu();
    const [form, setForm] = useState(initial);

    const handleAdd = () => {
        const priceNum = Number(form.price);
        if (!form.name || isNaN(priceNum) || priceNum <= 0) {
            Alert.alert('Validation', 'Please enter a valid name and price greater than 0');
            return;
        }
        addItem({ name: form.name, description: form.description, course: form.course, price: priceNum });
        setForm(initial);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Chef — Manage Menu</Text>

            <TextInput placeholder="Dish name" style={styles.input} value={form.name} onChangeText={n => setForm(s => ({ ...s, name: n }))} />
            <TextInput placeholder="Description" style={styles.input} value={form.description} onChangeText={d => setForm(s => ({ ...s, description: d }))} />
            <Text style={styles.label}>Course</Text>
            <View style={styles.courseRow}>
                {(['Starter', 'Main', 'Dessert'] as Course[]).map(c => (
                    <Button key={c} title={c} onPress={() => setForm(s => ({ ...s, course: c }))} />
                ))}
            </View>
            <TextInput placeholder="Price (R)" style={styles.input} keyboardType="numeric" value={form.price} onChangeText={p => setForm(s => ({ ...s, price: p }))} />

            <Button title="Add Dish" onPress={handleAdd} />

            <Text style={styles.subtitle}>Existing items</Text>
            <FlatList
                data={menu}
                keyExtractor={i => i.id}
                renderItem={({ item }) => (
                    <View style={styles.itemRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>{item.name} — R {item.price.toFixed(2)}</Text>
                            <Text style={styles.meta}>{item.course} • {item.description}</Text>
                        </View>
                        <Button title="Remove" color="#b00" onPress={() => removeItem(item.id)} />
                    </View>
                )}
            />
            <View style={{ marginTop: 8 }}>
                <Button title="Back to Home" onPress={() => navigation.goBack()} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 12 },
    title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 6 },
    label: { marginBottom: 4, fontWeight: '600' },
    courseRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    subtitle: { fontSize: 18, marginTop: 12, marginBottom: 8 },
    itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 0.5, borderColor: '#ddd' },
    itemName: { fontWeight: '600' },
    meta: { color: '#555' },
});
