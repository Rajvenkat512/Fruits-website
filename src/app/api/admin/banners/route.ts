import { NextResponse } from 'next/server';

export async function GET() {
    const banners = [
        {
            id: '1',
            title: "Summer Sale",
            subtitle: "Up to 50% Off",
            image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?q=80&w=2626&auto=format&fit=crop",
            color: "bg-orange-100",
            link: "/products"
        },
        {
            id: '2',
            title: "Fresh Berries",
            subtitle: "Just Arrived",
            image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?q=80&w=2596&auto=format&fit=crop",
            color: "bg-red-100",
            link: "/products"
        }
    ];

    return NextResponse.json({ success: true, data: banners });
}
