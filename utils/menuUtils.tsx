
// src/utils/menuUtils.ts
import { MenuItem, Course } from '../data/menuTypes';

export function averagePriceByCourse(items: MenuItem[], course: Course) {
    const filtered = items.filter(i => i.course === course);
    if (filtered.length === 0) return 0;
    const sum = filtered.reduce((s, it) => s + it.price, 0);
    return sum / filtered.length;
}

export function filterByCourse(items: MenuItem[], course?: Course) {
    if (!course) return items;
    return items.filter(i => i.course === course);
}
