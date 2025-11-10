// src/data/menuData.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MenuItem } from './menuTypes';

type MenuContextType = {
    menu: MenuItem[];
    addItem: (item: Omit<MenuItem, 'id'>) => void;
    removeItem: (id: string) => void;
    setMenu: (items: MenuItem[]) => void;
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const useMenu = () => {
    const ctx = useContext(MenuContext);
    if (!ctx) throw new Error('useMenu must be used inside MenuProvider');
    return ctx;
};

// 👇 simple custom ID generator (no uuid)
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 9);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
    const [menu, setMenu] = useState<MenuItem[]>([
        { id: generateId(), name: 'Tomato Soup', description: 'Warm starter', course: 'Starter', price: 35 },
        { id: generateId(), name: 'Grilled Steak', description: '200g sirloin', course: 'Main', price: 120 },
        { id: generateId(), name: 'Cheesecake', description: 'Creamy', course: 'Dessert', price: 45 },
    ]);

    const addItem = (item: Omit<MenuItem, 'id'>) => {
        setMenu(prev => [...prev, { ...item, id: generateId() }]);
    };

    const removeItem = (id: string) => {
        setMenu(prev => prev.filter(i => i.id !== id));
    };

    return (
        <MenuContext.Provider value={{ menu, addItem, removeItem, setMenu }}>
            {children}
        </MenuContext.Provider>
    );
};
