import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-white">
          <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
              <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl animate-fade-in-up">
                Fresh Fruits Delivered to Your Doorstep
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 animate-fade-in-up delay-100">
                Experience the taste of nature with our premium selection of fresh, organic fruits.
                Sourced directly from farmers, delivered with care.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <Link href="/register">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/login">
                  <Button variant="ghost" size="lg">Log In <span aria-hidden="true">→</span></Button>
                </Link>
              </div>
            </div>
            {/* Visual Element / Image Placeholder */}
            <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32">
              <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
                <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 animate-float">
                  <img
                    src="https://www.thehealthy.com/wp-content/uploads/2025/05/GettyImages-2178111688.jpg"
                    alt="App screenshot"
                    width={100}
                    height={100}
                    className="w-[35rem] rounded-md shadow-2xl ring-1 ring-gray-900/10"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shop by Category Section */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl animate-fade-in-up">
              Shop by Category
            </h2>
            <p className="mt-2 text-lg leading-8 text-gray-600 animate-fade-in-up delay-100">
              Explore our fresh collection of organic fruits
            </p>
            <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-6 animate-fade-in-up delay-200">
              {[
                { name: 'Apples', color: 'bg-red-100', icon: '🍎' },
                { name: 'Mangoes', color: 'bg-yellow-100', icon: '🥭' },
                { name: 'Oranges', color: 'bg-orange-100', icon: '🍊' },
                { name: 'Berries', color: 'bg-purple-100', icon: '🫐' },
                { name: 'Bananas', color: 'bg-yellow-50', icon: '🍌' },
                { name: 'Exotic', color: 'bg-green-100', icon: '🥥' },
              ].map((category) => (
                <div key={category.name} className={`${category.color} rounded-2xl p-6 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer`}>
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <h3 className="text-sm font-semibold text-gray-900">{category.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* Features Section */}
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-indigo-600">Why Choose Us</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Everything you need for a healthy lifestyle
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
                {[
                  {
                    name: 'Fast Delivery',
                    description: 'Get your fresh fruits delivered to your doorstep within 24 hours.',
                    icon: (
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-4.5H4.95a2 2 0 01-1.945-2.444 6.75 6.75 0 016.741-6.75H16.5a2.125 2.125 0 012.13 2.125v10.5a2.125 2.125 0 01-2.125 2.125z" />
                      </svg>
                    ),
                  },
                  {
                    name: '100% Organic',
                    description: 'Sourced directly from certified organic farms without harmful chemicals.',
                    icon: (
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                      </svg>
                    ),
                  },
                  {
                    name: '24/7 Support',
                    description: 'Our team is always here to help you with any questions or concerns.',
                    icon: (
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-2.281L10.5 2.25h-4.5c-1.11 0-2.09.84-2.193 1.98-.027.34-.052.68-.072 1.02l-3 3v3.091l3-3c.424 0 .933.02 1.433.056.251.018.502.04.755.066m9.345 8.334a2.126 2.126 0 001.98-2.192v-4.286c0-.969-.616-1.813-1.5-2.097" />
                      </svg>
                    ),
                  },
                ].map((feature) => (
                  <div key={feature.name} className="relative pl-16">
                    <dt className="text-base font-semibold leading-7 text-gray-900">
                      <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                        {feature.icon}
                      </div>
                      {feature.name}
                    </dt>
                    <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Scrolling Products Section */}
        <section className="bg-gray-50 py-16 overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Trending Products</h2>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="flex animate-marquee space-x-8 w-max hover:[animation-play-state:paused]">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex space-x-8">
                  {[
                    { name: 'Fresh Apples', price: '$4.99', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=60' },
                    { name: 'Organic Bananas', price: '$2.99', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&auto=format&fit=crop&q=60' },
                    { name: 'Red Cherries', price: '$8.99', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&auto=format&fit=crop&q=60' },
                    { name: 'Juicy Oranges', price: '$3.50', image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee8b?w=500&auto=format&fit=crop&q=60' },
                    { name: 'Green Grapes', price: '$5.99', image: 'https://images.unsplash.com/photo-1537640538965-1756e1715006?w=500&auto=format&fit=crop&q=60' },
                    { name: 'Fresh Strawberries', price: '$6.99', image: 'https://images.unsplash.com/photo-1587393855524-0b9f5b3388ee?w=500&auto=format&fit=crop&q=60' },
                  ].map((product, idx) => (
                    <div key={idx} className="w-64 flex-shrink-0 bg-white rounded-lg shadow-md p-4 transition-transform hover:scale-105">
                      <img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded-md" />
                      <h3 className="mt-4 text-lg font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-gray-600">{product.price}</p>
                      <Button className="mt-3 w-full" size="sm">Add to Cart</Button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div >
  );
}
