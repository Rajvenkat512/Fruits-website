import { NextResponse } from 'next/server';

export async function GET() {
    const categories = [
        { id: '1', name: 'Citrus', image: 'https://images.unsplash.com/photo-1582979512210-99b6a53385f9?q=80&w=2670&auto=format&fit=crop' },
        { id: '2', name: 'Berries', image: 'https://images.unsplash.com/photo-1576181256396-9fdb96f53e61?q=80&w=2576&auto=format&fit=crop' },
        { id: '3', name: 'Tropical', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop' },
        { id: '4', name: 'Stone Fruit', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?q=80&w=2515&auto=format&fit=crop' },
    ];

    return NextResponse.json({ success: true, data: categories });
}
