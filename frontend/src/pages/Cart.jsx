import React, { useState, useEffect } from 'react';
import api from '../services/api.jsx';

function Cart() {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(storedCart);
        calculateTotal(storedCart);
    }, []);

    const calculateTotal = (items) => {
        setTotal(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
    };

    const updateQuantity = (id, delta) => {
        const newCart = cart.map((item) => {
            if (item.id === id) {
                item.quantity = Math.max(1, item.quantity + delta);
            }
            return item;
        });
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        calculateTotal(newCart);
    };

    const removeItem = (id) => {
        const newCart = cart.filter((item) => item.id !== id);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        calculateTotal(newCart);
    };

    const checkout = () => {
        api.post('/orders', { items: cart, total }).then(() => {
            localStorage.removeItem('cart');
            setCart([]);
            alert('Order placed');
        }).catch(() => alert('Checkout failed'));
    };

    return (
        <div className="max-w-7xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Cart</h1>
            {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center mb-3 border-b pb-2">
                    <div>{item.name}</div>
                    <div>${item.price}</div>
                    <div className="flex items-center">
                        <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-200 px-2 py-1 rounded">-</button>
                        <span className="mx-2">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-200 px-2 py-1 rounded">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                        Remove
                    </button>
                </div>
            ))}
            <h3 className="text-xl font-bold mt-4">Total: ${total}</h3>
            <button onClick={checkout} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2">
                Checkout
            </button>
        </div>
    );
}

export default Cart;