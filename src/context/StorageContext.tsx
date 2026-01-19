'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { dummyProducts, dummyCategories } from '@/data/dummyProducts';

// Types (You might want to move these to a types file later)
export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    mrp: number;
    images: string[];
    category: { name: string; slug: string };
    stock?: number;
    status?: 'Active' | 'Draft';
}

export interface Category {
    _id: string;
    name: string;
    slug: string;
}

export interface Order {
    _id: string;
    customerName: string;
    total: number;
    status: 'Pending' | 'Shipped' | 'Delivered';
    date: string;
    items: { productName: string; quantity: number; price: number }[];
}

interface StorageContextType {
    products: Product[];
    categories: Category[];
    orders: Order[];
    addProduct: (product: Product) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    addCategory: (category: Category) => void;
    updateCategory: (id: string, category: Partial<Category>) => void;
    deleteCategory: (id: string) => void;
    resetData: () => void;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export function StorageProvider({ children }: { children: React.ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initialize Data
    useEffect(() => {
        const storedProducts = localStorage.getItem('products');
        const storedCategories = localStorage.getItem('categories');
        const storedOrders = localStorage.getItem('orders');

        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts(dummyProducts);
            localStorage.setItem('products', JSON.stringify(dummyProducts));
        }

        if (storedCategories) {
            setCategories(JSON.parse(storedCategories));
        } else {
            setCategories(dummyCategories);
            localStorage.setItem('categories', JSON.stringify(dummyCategories));
        }

        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        } else {
            // Mock Orders if empty
            const mockOrders: Order[] = [
                {
                    _id: 'ord_1',
                    customerName: 'Rahul Sharma',
                    total: 1499,
                    status: 'Pending',
                    date: new Date().toISOString(),
                    items: [{ productName: 'Royal Kundan Earrings', quantity: 1, price: 1499 }]
                },
                {
                    _id: 'ord_2',
                    customerName: 'Priya Patel',
                    total: 4500,
                    status: 'Delivered',
                    date: new Date(Date.now() - 86400000).toISOString(),
                    items: [{ productName: 'Gold Temple Necklace', quantity: 1, price: 4500 }]
                }
            ];
            setOrders(mockOrders);
            localStorage.setItem('orders', JSON.stringify(mockOrders));
        }
        setIsLoaded(true);
    }, []);

    // Persistence
    useEffect(() => {
        if (isLoaded) localStorage.setItem('products', JSON.stringify(products));
    }, [products, isLoaded]);

    useEffect(() => {
        if (isLoaded) localStorage.setItem('categories', JSON.stringify(categories));
    }, [categories, isLoaded]);
    
    useEffect(() => {
        if (isLoaded) localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders, isLoaded]);


    const addProduct = (product: Product) => {
        setProducts(prev => [product, ...prev]);
    };

    const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
        setProducts(prev => prev.map(p => p._id === id ? { ...p, ...updatedProduct } : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p._id !== id));
    };

    const addCategory = (category: Category) => {
        setCategories(prev => [...prev, category]);
    };

    const updateCategory = (id: string, updatedCategory: Partial<Category>) => {
        setCategories(prev => prev.map(c => c._id === id ? { ...c, ...updatedCategory } : c));
    };

    const deleteCategory = (id: string) => {
        setCategories(prev => prev.filter(c => c._id !== id));
    };

    const resetData = () => {
        setProducts(dummyProducts);
        setCategories(dummyCategories);
        localStorage.removeItem('products');
        localStorage.removeItem('categories');
        localStorage.removeItem('orders');
        window.location.reload();
    };

    return (
        <StorageContext.Provider value={{
            products,
            categories,
            orders,
            addProduct,
            updateProduct,
            deleteProduct,
            addCategory,
            updateCategory,
            deleteCategory,
            resetData
        }}>
            {children}
        </StorageContext.Provider>
    );
}

export function useStorage() {
    const context = useContext(StorageContext);
    if (context === undefined) {
        throw new Error('useStorage must be used within a StorageProvider');
    }
    return context;
}
