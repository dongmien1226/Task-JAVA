import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            {/* Header/Navigation */}
            <header className="sticky top-0 bg-white shadow-md z-10">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-red-600">E-commerce App</Link>

                    {/* Nav Links - Desktop */}
                    <nav className="hidden md:flex space-x-6">
                        <Link to="/products" className="text-gray-700 hover:text-red-600">Shop Products</Link>
                        <Link to="/cart" className="text-gray-700 hover:text-red-600">Cart</Link>
                        <Link to="/chat" className="text-gray-700 hover:text-red-600">Chat</Link>
                        <Link to="/login" className="text-gray-700 hover:text-red-600">Login</Link>
                        <Link to="/admin" className="text-gray-700 hover:text-red-600">Admin</Link>
                    </nav>

                    {/* Icons - Search, Account, Cart (mimic Uniqlo's right-side icons) */}
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-700 hover:text-red-600">🔍</button> {/* Search Icon */}
                        <Link to="/login" className="text-gray-700 hover:text-red-600">👤</Link> {/* Account */}
                        <Link to="/cart" className="text-gray-700 hover:text-red-600">🛒</Link> {/* Cart */}

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden text-gray-700 hover:text-red-600"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            ☰
                        </button>
                    </div>
                </div>

                {/* Mobile Nav (toggleable) */}
                {isMenuOpen && (
                    <nav className="md:hidden flex flex-col space-y-2 px-4 py-2 bg-white">
                        <Link to="/products" className="text-gray-700 hover:text-red-600">Shop Products</Link>
                        <Link to="/cart" className="text-gray-700 hover:text-red-600">Cart</Link>
                        <Link to="/chat" className="text-gray-700 hover:text-red-600">Chat</Link>
                        <Link to="/login" className="text-gray-700 hover:text-red-600">Login</Link>
                        <Link to="/admin" className="text-gray-700 hover:text-red-600">Admin</Link>
                    </nav>
                )}
            </header>

            {/* Hero Banner */}
            <section className="relative h-96 bg-gray-200 flex items-center justify-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1441984904996-e4b6ba687e04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                    alt="Fashion Promotion Banner"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">Welcome to E-commerce App</h1>
                    <p className="text-xl text-white mb-6 drop-shadow-md">Discover quality products at affordable prices</p>
                    <Link to="/products" className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700">
                        Shop Now
                    </Link>
                </div>
            </section>

            {/* Main Content Sections */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Featured Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-100 p-4 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow">
                        <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                            alt="Women's Clothing"
                            className="mb-4 rounded object-cover h-48 w-full"
                        />
                        <h3 className="text-xl font-semibold text-gray-800">Women's Clothing</h3>
                        <p className="text-gray-600">Explore our latest arrivals</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow">
                        <img
                            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                            alt="Men's Clothing"
                            className="mb-4 rounded object-cover h-48 w-full"
                        />
                        <h3 className="text-xl font-semibold text-gray-800">Men's Clothing</h3>
                        <p className="text-gray-600">Best sellers</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow">
                        <img
                            src="https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80"
                            alt="Kids' Clothing"
                            className="mb-4 rounded object-cover h-48 w-full"
                        />
                        <h3 className="text-xl font-semibold text-gray-800">Kids' Clothing</h3>
                        <p className="text-gray-600">Limited offers</p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-6">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between space-y-4 md:space-y-0">
                    <div>
                        <h4 className="font-bold mb-2 text-lg">About Us</h4>
                        <p>Quality e-commerce solutions</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-2 text-lg">Links</h4>
                        <ul className="space-y-1">
                            <li><Link to="/products" className="hover:text-red-400">Products</Link></li>
                            <li><Link to="/cart" className="hover:text-red-400">Cart</Link></li>
                            <li><Link to="/login" className="hover:text-red-400">Login</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-2 text-lg">Contact</h4>
                        <p>Email: support@example.com</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;