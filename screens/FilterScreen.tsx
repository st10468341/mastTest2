// src/screens/FilterScreen.tsx
import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useMenu } from '../data/menuData';
import { filterByCourse } from '../utils/menuUtils';
import { Course } from '../data/menuTypes';

export default function FilterScreen({ navigation }: any) {
    const { menu } = useMenu();
    const [selected, setSelected] = useState<Course | 'All'>('All');

    const courses: (Course | 'All')[] = ['All', 'Starter', 'Main', 'Dessert'];

    const items = selected === 'All' ? menu : filterByCourse(menu, selected as Course);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Filter by Course</Text>

            <View style={styles.buttons}>
                {courses.map(c => (
                    <Button
                        key={c}
                        title={c}
                        onPress={() => setSelected(c)}
                    />
                ))}
            </View>

            <Text style={styles.subtitle}>Showing: {selected}</Text>
            <FlatList
                data={items}
                keyExtractor={i => i.id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.name} — R {item.price.toFixed(2)}</Text>
                        <Text style={styles.meta}>{item.course} • {item.description}</Text>
                    </View>
                )}
            />
            <View style={{ marginTop: 12 }}>
                <Button title="Back" onPress={() => navigation.goBack()} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 12 },
    title: { fontSize: 20, fontWeight: '700' },
    buttons: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
    subtitle: { fontSize: 16, marginBottom: 8 },
    item: { paddingVertical: 8, borderBottomWidth: 0.5, borderColor: '#ddd' },
    name: { fontWeight: '600' },
    meta: { color: '#555' },
});
