// 'use client';

// import { useEffect, useState } from 'react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import api from '@/lib/api';
// import Button from '@/components/ui/Button';
// import Link from 'next/link';

// /* ================= TYPES ================= */

// interface Banner {
//     id: string;
//     title: string;
//     subtitle: string;
//     image: string;
//     color?: string;
//     link?: string;
// }

// interface Category {
//     id: string;
//     name: string;
//     image: string;
// }

// interface Product {
//     id: string;
//     name: string;
//     price: number;
//     image: string;
// }

// /* ================= PAGE ================= */

// export default function HomePage() {
//     const [banners, setBanners] = useState<Banner[]>([]);
//     const [categories, setCategories] = useState<Category[]>([]);
//     const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
//     const [loading, setLoading] = useState(true);

//     // Carousel State
//     const [currentSlide, setCurrentSlide] = useState(0);

//     /* ================= FETCH DATA ================= */

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 /* 🔹 BANNERS FROM ADMIN API */
//                 const bannerRes = await api.get('/admin/banners');
//                 const bannerData = bannerRes.data?.data || (Array.isArray(bannerRes.data) ? bannerRes.data : []);
//                 setBanners(bannerData);

//                 /* 🔹 CATEGORIES FROM API */
//                 const categoryRes = await api.get('/admin/categories');
//                 const categoryData = categoryRes.data?.data || (Array.isArray(categoryRes.data) ? categoryRes.data : []);
//                 setCategories(categoryData);

//                 /* 🔹 TRENDING PRODUCTS FROM API */
//                 const productRes = await api.get('/admin/products');
//                 const productData = productRes.data?.data || (Array.isArray(productRes.data) ? productRes.data : []);
//                 setTrendingProducts(productData);

//             } catch (error) {
//                 console.error('Failed to load home page data', error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, []);

//     // Auto-scroll effect
//     useEffect(() => {
//         if (banners.length === 0) return;
//         const interval = setInterval(() => {
//             setCurrentSlide((prev) => (prev + 1) % banners.length);
//         }, 5000);
//         return () => clearInterval(interval);
//     }, [banners.length]);

//     const nextSlide = () => {
//         setCurrentSlide((prev) => (prev + 1) % banners.length);
//     };

//     const prevSlide = () => {
//         setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
//     };

//     /* ================= LOADER ================= */

//     if (loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <div className="animate-spin h-12 w-12 rounded-full border-t-2 border-b-2 border-indigo-600" />
//             </div>
//         );
//     }

//     /* ================= UI ================= */

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <Navbar />

//             <main className="pt-16 pb-24">

//                 {/* ================= BANNER CAROUSEL ================= */}
//                 {banners.length > 0 && (
//                     <section className="relative w-full h-[400px] overflow-hidden mt-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//                         <div className="relative w-full h-full rounded-2xl overflow-hidden">
//                             {/* Slides */}
//                             {banners.map((banner, index) => (
//                                 <div
//                                     key={banner.id || index}
//                                     className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
//                                         }`}
//                                 >
//                                     <img
//                                         src={banner.image}
//                                         alt={banner.title}
//                                         className="w-full h-full object-cover"
//                                     />
//                                     <div className={`absolute inset-0 flex flex-col justify-center px-12 ${banner.color ? banner.color + '/80' : 'bg-black/30'}`}>
//                                         <div className="max-w-xl text-white">
//                                             <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up">{banner.title}</h2>
//                                             <p className="text-xl mb-6 animate-fade-in-up delay-100">{banner.subtitle}</p>
//                                             <Link href={banner.link || '#'}>
//                                                 <Button size="lg" className="animate-fade-in-up delay-200">Shop Now</Button>
//                                             </Link>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}

//                             {/* Controls */}
//                             <button
//                                 onClick={prevSlide}
//                                 className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-all"
//                             >
//                                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
//                             </button>
//                             <button
//                                 onClick={nextSlide}
//                                 className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-all"
//                             >
//                                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
//                             </button>

//                             {/* Indicators */}
//                             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
//                                 {banners.map((_, index) => (
//                                     <button
//                                         key={index}
//                                         onClick={() => setCurrentSlide(index)}
//                                         className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
//                                             }`}
//                                     />
//                                 ))}
//                             </div>
//                         </div>
//                     </section>
//                 )}

//                 {/* ================= CATEGORIES ================= */}
//                 <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//                         {categories.map((category) => (
//                             <div key={category.id} className="group cursor-pointer">
//                                 <div className="aspect-square overflow-hidden rounded-xl bg-gray-200">
//                                     <img
//                                         src={category.image}
//                                         alt={category.name}
//                                         className="h-full w-full object-cover group-hover:scale-105 transition-transform"
//                                     />
//                                 </div>
//                                 <h3 className="mt-4 text-center font-medium">{category.name}</h3>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 {/* ================= TRENDING PRODUCTS ================= */}
//                <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
//   <div className="flex justify-between mb-6">
//     <h2 className="text-2xl font-bold text-gray-900">Trending Products</h2>
//     <a className="text-indigo-600 font-medium" href="#">
//       View all →
//     </a>
//   </div>

//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//     {trendingProducts.map((product) => (
//       <div
//         key={product.id}
//         className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
//       >
//         {/* Image */}
//         <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-full w-full object-cover"
//           />
//         </div>

//         {/* Content */}
//         <div className="mt-4 space-y-2">
//           <h3 className="text-sm font-semibold text-gray-900">
//             {product.name}
//           </h3>

//           <p className="text-xs text-gray-500 line-clamp-2">
//             {product.description}
//           </p>

//           <div className="flex items-center justify-between">
//             <p className="text-sm font-bold text-gray-900">
//               ₹{product.price}
//             </p>

//             <span
//               className={`text-xs font-medium ${
//                 product.stock > 0
//                   ? "text-green-600"
//                   : "text-red-600"
//               }`}
//             >
//               {product.stock > 0
//                 ? `In stock (${product.stock})`
//                 : "Out of stock"}
//             </span>
//           </div>
//         </div>
//       </div>
//     ))}
//   </div>
// </section>

//             </main>

//             <Footer />
//         </div>
//     );
// }



'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import Link from 'next/link';

/* ================= TYPES ================= */

interface Banner {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    color?: string;
    link?: string;
}

interface Category {
    id: string;
    name: string;
    image: string;
}

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    image: string;
}

/* ================= PAGE ================= */

export default function HomePage() {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);

    /* ================= FETCH DATA ================= */

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [bannerRes, categoryRes, productRes] = await Promise.all([
                    api.get('/admin/banners'),
                    api.get('/admin/categories'),
                    api.get('/admin/products'),
                ]);

                setBanners(bannerRes.data?.data ?? bannerRes.data ?? []);
                setCategories(categoryRes.data?.data ?? categoryRes.data ?? []);
                setTrendingProducts(productRes.data?.data ?? productRes.data ?? []);
            } catch (error) {
                console.error('Failed to load home page data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    /* ================= CAROUSEL AUTO SLIDE ================= */

    useEffect(() => {
        if (banners.length === 0) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners.length]);

    const nextSlide = () =>
        setCurrentSlide((prev) => (prev + 1) % banners.length);

    const prevSlide = () =>
        setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

    /* ================= LOADER ================= */

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            </div>
        );
    }

    /* ================= UI ================= */

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="pt-16 pb-24">
                {/* ================= BANNERS ================= */}
                {banners.length > 0 && (
                    <section className="relative h-[400px] mx-auto max-w-7xl px-4">
                        <div className="relative h-full overflow-hidden rounded-2xl">
                            {banners.map((banner, index) => (
                                <div
                                    key={banner.id}
                                    className={`absolute inset-0 transition-opacity duration-700 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0'
                                        }`}
                                >
                                    <img
                                        src={banner.image}
                                        alt={banner.title}
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex items-center px-12">
                                        <div className="text-white max-w-xl">
                                            <h2 className="text-4xl font-bold mb-4">
                                                {banner.title}
                                            </h2>
                                            <p className="mb-6">{banner.subtitle}</p>
                                            <Link href={banner.link || '#'}>
                                                <Button size="lg">Shop Now</Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={prevSlide}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 p-2 rounded-full"
                            >
                                ‹
                            </button>
                            <button
                                onClick={nextSlide}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 p-2 rounded-full"
                            >
                                ›
                            </button>
                        </div>
                    </section>
                )}

                {/* ================= CATEGORIES ================= */}
                <section className="mx-auto max-w-7xl px-4 mt-16">
                    <h2 className="text-2xl font-bold mb-6 text-black">Shop by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <div key={category.id} className="group cursor-pointer">
                                <div className="aspect-square overflow-hidden rounded-xl bg-gray-200">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="h-full w-full object-cover group-hover:scale-105 transition"
                                    />
                                </div>
                                <h3 className="mt-3 text-center font-medium">
                                    {category.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ================= TRENDING PRODUCTS ================= */}
                <section className="mx-auto max-w-7xl px-4 mt-16">
                    <div className="flex justify-between mb-6">
                        <h2 className="text-2xl font-bold text-black">Trending Products</h2>
                        <Link href="#" className="text-indigo-600 font-medium">
                            View all →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {trendingProducts.length > 0 ? (
                            trendingProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md"
                                >
                                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div className="mt-4 space-y-2">
                                        <h3 className="text-sm font-semibold text-black">
                                            {product.name}
                                        </h3>

                                        <p className="text-xs text-gray-500 line-clamp-2 text-black">
                                            {product.description}
                                        </p>

                                        <div className="flex justify-between items-center">
                                            <p className="font-bold text-black">₹{product.price}</p>
                                            <span
                                                className={`text-xs ${product.stock > 0
                                                    ? 'text-green-600'
                                                    : 'text-red-600'
                                                    }`}
                                            >
                                                {product.stock > 0
                                                    ? `In stock (${product.stock})`
                                                    : 'Out of stock'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="col-span-full text-center text-gray-500">
                                No products available
                            </p>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
