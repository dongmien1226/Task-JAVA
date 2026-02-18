import React, { useState, useEffect } from 'react';
import api from '../services/api.jsx';
import { Link } from 'react-router-dom';

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const url = search ? `/products/search?keyword=${search}` : '/products';
        api.get(url).then((res) => setProducts(res.data));
    }, [search]);

    return (
        <div className="max-w-7xl mx-auto p-4">
            <input
                type="text"
                placeholder="Search products..."
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 mb-4 w-full rounded"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.map((product) => (
                    <div key={product.id} className="border p-4 rounded shadow">
                        <h5 className="text-xl font-bold">{product.name}</h5>
                        <p>{product.description}</p>
                        <p className="font-semibold">${product.price}</p>
                        <Link to={`/products/${product.id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                            View
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;