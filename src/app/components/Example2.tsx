import React from 'react';

export default async function Example2() {
    // This fetch runs on the server *before* sending HTML to the browser
    const baseUrl =
        process.env.VERCEL_URL // provided automatically in production (e.g. 'your-app.vercel.app')
            ? `https://${process.env.VERCEL_URL}`
            : 'http://localhost:3000'; // fallback for local dev

    const res = await fetch(`${baseUrl}/api/example`, {
        cache: 'no-store', // ensures no stale cache (like getServerSideProps)
    });

    if (!res.ok) {
        throw new Error('Failed to fetch data from /api/example');
    }

    const data = await res.json();

    return (
        <div className="border rounded-lg p-6 bg-blue-50 w-full max-w-2xl">
            <h2 className="text-xl font-semibold mb-4">EXAMPLE 2 API Response:</h2>
            <p className="text-lg">{data.message}</p>
        </div>
    );
}
