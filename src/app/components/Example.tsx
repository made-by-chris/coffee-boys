'use client';

import { useState, useEffect } from 'react';

export default function Example() {
    const [message, setMessage] = useState<string>('');

    useEffect(() => {
        fetch('/api/example')
            .then(res => res.json())
            .then(data => setMessage(data.message));
    }, []);

    return (
        <div className="border rounded-lg p-6 bg-blue-50 w-full max-w-2xl">
            <h2 className="text-xl font-semibold mb-4">EXAMPLE 1 API Response:</h2>
            <p className="text-lg">{message || 'Loading...'}</p>
        </div>
    );
}
