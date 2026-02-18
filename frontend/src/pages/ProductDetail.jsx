import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api.jsx';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        api.get(`/products/${id}`).then((res) => setProduct(res.data));
    }, [id]);

    const addToCart = () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find((item) => item.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Added to cart');
    };

    if (!product) return <div className="text-center p-4">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="mb-2">{product.description}</p>
            <p className="font-semibold mb-4">${product.price}</p>
            <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                min="1"
                className="border p-2 w-20 mr-2 rounded"
            />
            <button onClick={addToCart} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Add to Cart
            </button>
        </div>
    );
}

export default ProductDetail;