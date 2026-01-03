import { NextResponse } from 'next/server';

export async function GET() {
    const products = [
        { id: '1', name: 'Organic Bananas', price: 1.99, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86271?q=80&w=2535&auto=format&fit=crop' },
        { id: '2', name: 'Red Apples', price: 2.49, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=2574&auto=format&fit=crop' },
        { id: '3', name: 'Fresh Avocado', price: 3.99, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=2575&auto=format&fit=crop' },
        { id: '4', name: 'Strawberries', price: 4.99, image: 'https://images.unsplash.com/photo-1518635017498-87f514b751ba?q=80&w=2538&auto=format&fit=crop' },
    ];

    return NextResponse.json({ success: true, data: products });
}
