import React, { useState, useEffect } from 'react';
import api from '../services/api.jsx';

function AdminDashboard() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: 0, stock: 0 });

  useEffect(() => {
    api.get('/products').then((res) => setProducts(res.data));
    api.get('/orders').then((res) => setOrders(res.data));
    api.get('/admin/users').then((res) => setUsers(res.data));
  }, []);

  const addProduct = () => {
    api.post('/products', newProduct).then((res) => {
      setProducts([...products, res.data]);
      setNewProduct({ name: '', description: '', price: 0, stock: 0 });
    });
  };

  const deleteProduct = (id) => {
    api.delete(`/products/${id}`).then(() => {
      setProducts(products.filter((p) => p.id !== id));
    });
  };

  const updateOrderStatus = (id, status) => {
    api.put(`/orders/${id}/status?status=${status}`).then(() => {
      setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
    });
  };

  const deleteUser = (id) => {
    api.delete(`/admin/users/${id}`).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <div className="space-x-4 mb-4">
        <button onClick={() => setTab('products')} className="bg-gray-200 px-4 py-2 rounded">Products</button>
        <button onClick={() => setTab('orders')} className="bg-gray-200 px-4 py-2 rounded">Orders</button>
        <button onClick={() => setTab('users')} className="bg-gray-200 px-4 py-2 rounded">Users</button>
      </div>

      {tab === 'products' && (
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Products</h2>
          <div className="space-y-2 mb-4">
            <input placeholder="Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="border p-2 w-full rounded" />
            <input placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="border p-2 w-full rounded" />
            <input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })} className="border p-2 w-full rounded" />
            <input type="number" placeholder="Stock" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })} className="border p-2 w-full rounded" />
            <button onClick={addProduct} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add Product</button>
          </div>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.id} className="flex justify-between">
                {p.name} - ${p.price}
                <button onClick={() => deleteProduct(p.id)} className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === 'orders' && (
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Orders</h2>
          <ul className="space-y-2">
            {orders.map((o) => (
              <li key={o.id} className="flex items-center space-x-4">
                Order {o.id} - Total ${o.total} - Status: {o.status}
                <select onChange={(e) => updateOrderStatus(o.id, e.target.value)} value={o.status} className="border p-1 rounded">
                  <option>PENDING</option>
                  <option>SHIPPED</option>
                  <option>DELIVERED</option>
                </select>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === 'users' && (
        <div>
          <h2 className="text-2xl font-bold mb-2">Manage Users</h2>
          <ul className="space-y-2">
            {users.map((u) => (
              <li key={u.id} className="flex justify-between">
                {u.username} - {u.email}
                <button onClick={() => deleteUser(u.id)} className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;