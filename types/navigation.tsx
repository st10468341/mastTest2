// types/navigation.ts

// types/navigation.tsx
export type RootStackParamList = {
    HomeScreen: undefined;
    AddScreen: undefined; // must match exactly
    FilterScreen: undefined;
};


export interface MenuItem {
    id: string;
    name: string;
    price: number;
    course: string;
}
