// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useMenu } from '../data/menuData';
import { averagePriceByCourse } from '../utils/menuUtils';
import { Course } from '../data/menuTypes';
import { Button } from 'react-native';



const courses: Course[] = ['Starter', 'Main', 'Dessert'];

export default function HomeScreen({ navigation }: any) {
    const { menu } = useMenu();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Full Menu</Text>

            <View style={styles.averages}>
                {courses.map(c => {
                    const avg = averagePriceByCourse(menu, c);
                    return (
                        <View key={c} style={styles.avgRow}>
                            <Text style={styles.course}>{c} average:</Text>
                            <Text style={styles.price}>R {avg.toFixed(2)}</Text>
                        </View>
                    );
                })}
            </View>

            <Text style={styles.subtitle}>All items ({menu.length})</Text>
            <FlatList
                data={menu}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.name} — R {item.price.toFixed(2)}</Text>
                        <Text style={styles.meta}>{item.course} • {item.description}</Text>
                    </View>
                )}
            />

            <View style={styles.buttons}>
                <Button title="Chef: Manage Menu" onPress={() => navigation.navigate('Chef')} />
                <Button title="Guest: Filter by Course" onPress={() => navigation.navigate('Filter')} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
    averages: { marginBottom: 12 },
    avgRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
    course: { fontSize: 16 },
    price: { fontSize: 16, fontWeight: '600' },
    subtitle: { fontSize: 18, marginVertical: 8 },
    item: { paddingVertical: 8, borderBottomWidth: 0.5, borderColor: '#ddd' },
    name: { fontWeight: '600' },
    meta: { color: '#555' },
    buttons: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
});
