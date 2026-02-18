import React, { useState } from 'react';
import api from '../../services/api.jsx';

function ForgotPassword() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        api.post('/auth/forgot-password', { email }).then(() => {
            alert('Reset email sent');
        }).catch(() => alert('Error'));
    };

    return (
        <div className="max-w-md mx-auto p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full rounded" />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
                    Send Reset Link
                </button>
            </form>
        </div>
    );
}

export default ForgotPassword;